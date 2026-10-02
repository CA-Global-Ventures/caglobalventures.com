from fastapi import (
    FastAPI, APIRouter, HTTPException, UploadFile, File, Form,
    Request, Response, Header, Query, Depends, BackgroundTasks,
)
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
import requests
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
from datetime import datetime, timezone, timedelta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', '').strip().lower()
EMERGENT_KEY = os.environ.get('EMERGENT_LLM_KEY')

# ---------- Email (Emergent managed Resend) ----------
EMAIL_BASE_URL = "https://integrations.emergentagent.com"  # constant, do not read from env
EMAIL_KEY = os.environ.get('EMERGENT_EMAIL_KEY')
EMAIL_FROM_NAME = os.environ.get('EMAIL_FROM_NAME', 'CA Global Ventures')
CONTACT_NOTIFY_EMAIL = os.environ.get('CONTACT_NOTIFY_EMAIL', 'info.caglobalventures@gmail.com')


def _esc(v: str) -> str:
    return (v or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


async def send_enquiry_email(payload) -> bool:
    if not EMAIL_KEY:
        logger.error("EMERGENT_EMAIL_KEY not configured; skipping email send")
        return False
    rows = [
        ("Name", payload.name),
        ("Email", payload.email),
        ("Phone", payload.phone or "—"),
        ("Company", payload.company or "—"),
        ("Country", payload.country or "—"),
        ("Service of interest", payload.inquiry_type),
    ]
    rows_html = "".join(
        f'<tr><td style="padding:6px 12px;color:#5B6B84;font-weight:600;white-space:nowrap;">{_esc(k)}</td>'
        f'<td style="padding:6px 12px;color:#0A2540;">{_esc(str(v))}</td></tr>'
        for k, v in rows
    )
    html = f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;background:#F5F8FC;padding:24px;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #E4E9F2;border-radius:12px;overflow:hidden;">
          <tr><td style="background:#0A2540;padding:20px 24px;color:#ffffff;font-size:18px;font-weight:bold;">New enquiry — CA Global Ventures</td></tr>
          <tr><td style="padding:16px 12px;">
            <table width="100%" cellpadding="0" cellspacing="0">{rows_html}</table>
          </td></tr>
          <tr><td style="padding:8px 24px 24px 24px;">
            <div style="color:#5B6B84;font-weight:600;margin-bottom:6px;">Message</div>
            <div style="color:#0A2540;line-height:1.6;white-space:pre-wrap;">{_esc(payload.message)}</div>
          </td></tr>
        </table>
      </td></tr>
    </table>
    """
    body = {
        "to": [CONTACT_NOTIFY_EMAIL],
        "subject": f"New enquiry ({payload.inquiry_type}) from {payload.name}",
        "html": html,
        "from_name": EMAIL_FROM_NAME,
        "contact_email": payload.email,
    }
    try:
        async with httpx.AsyncClient(timeout=30) as hc:
            resp = await hc.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=body,
            )
        resp.raise_for_status()
        return True
    except Exception as e:
        logger.error(f"Enquiry email send failed: {e}")
        return False

# ---------- Object storage ----------
STORAGE_URL = "https://integrations.emergentagent.com/objstore/api/v1/storage"
APP_NAME = "caventures"
storage_key = None

MIME_TYPES = {
    "jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png",
    "gif": "image/gif", "webp": "image/webp", "svg": "image/svg+xml",
    "pdf": "application/pdf", "csv": "text/csv", "txt": "text/plain",
    "doc": "application/msword",
    "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "xls": "application/vnd.ms-excel",
    "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
}


def init_storage():
    global storage_key
    if storage_key:
        return storage_key
    resp = requests.post(f"{STORAGE_URL}/init", json={"emergent_key": EMERGENT_KEY}, timeout=30)
    resp.raise_for_status()
    storage_key = resp.json()["storage_key"]
    return storage_key


def put_object(path: str, data: bytes, content_type: str) -> dict:
    key = init_storage()
    resp = requests.put(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key, "Content-Type": content_type},
        data=data, timeout=120,
    )
    resp.raise_for_status()
    return resp.json()


def get_object(path: str):
    key = init_storage()
    resp = requests.get(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key}, timeout=60,
    )
    resp.raise_for_status()
    return resp.content, resp.headers.get("Content-Type", "application/octet-stream")


app = FastAPI(title="CA Ventures API")
api_router = APIRouter(prefix="/api")


def now_iso():
    return datetime.now(timezone.utc).isoformat()


# ---------- Lead / marketing models ----------
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: Optional[str] = ""
    country: Optional[str] = ""
    email: EmailStr
    phone: Optional[str] = ""
    inquiry_type: str = "General"
    message: str
    created_at: str = Field(default_factory=now_iso)


class ContactCreate(BaseModel):
    name: str
    company: Optional[str] = ""
    country: Optional[str] = ""
    email: EmailStr
    phone: Optional[str] = ""
    inquiry_type: str = "General"
    message: str


class QuoteRequest(ContactMessage):
    pass


class QuoteCreate(ContactCreate):
    inquiry_type: str = "Wholesale"


class NewsletterSub(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    created_at: str = Field(default_factory=now_iso)


class NewsletterCreate(BaseModel):
    email: EmailStr


# ---------- Auth helpers ----------
async def get_current_user(request: Request, authorization: Optional[str] = Header(None)):
    token = request.cookies.get("session_token")
    if not token and authorization and authorization.startswith("Bearer "):
        token = authorization.split(" ", 1)[1]
    if not token:
        return None
    session = await db.user_sessions.find_one({"session_token": token}, {"_id": 0})
    if not session:
        return None
    expires_at = session["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        return None
    user = await db.users.find_one({"user_id": session["user_id"]}, {"_id": 0})
    return user


async def require_admin(request: Request, authorization: Optional[str] = Header(None)):
    user = await get_current_user(request, authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    if user.get("email", "").strip().lower() != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail="Admin access only")
    return user


# ---------- Marketing routes ----------
@api_router.get("/")
async def root():
    return {"message": "CA Ventures API"}


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact(payload: ContactCreate, background_tasks: BackgroundTasks):
    obj = ContactMessage(**payload.model_dump())
    await db.contacts.insert_one(obj.model_dump())
    background_tasks.add_task(send_enquiry_email, payload)
    return obj


@api_router.get("/contact", response_model=List[ContactMessage])
async def list_contacts(admin=Depends(require_admin)):
    return await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


@api_router.post("/quote", response_model=QuoteRequest)
async def create_quote(payload: QuoteCreate):
    obj = QuoteRequest(**payload.model_dump())
    await db.quotes.insert_one(obj.model_dump())
    return obj


@api_router.post("/newsletter", response_model=NewsletterSub)
async def create_sub(payload: NewsletterCreate):
    existing = await db.newsletter.find_one({"email": payload.email})
    if existing:
        raise HTTPException(status_code=409, detail="This email is already subscribed.")
    obj = NewsletterSub(**payload.model_dump())
    await db.newsletter.insert_one(obj.model_dump())
    return obj


# ---------- Auth routes (Emergent Google Auth) ----------
@api_router.post("/auth/session")
async def auth_session(response: Response, x_session_id: str = Header(None)):
    if not x_session_id:
        raise HTTPException(status_code=400, detail="Missing session id")
    r = requests.get(
        "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
        headers={"X-Session-ID": x_session_id}, timeout=30,
    )
    if r.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid session")
    data = r.json()
    email = data["email"]

    user = await db.users.find_one({"email": email}, {"_id": 0})
    if not user:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        user = {
            "user_id": user_id,
            "email": email,
            "name": data.get("name", ""),
            "picture": data.get("picture", ""),
            "created_at": now_iso(),
        }
        await db.users.insert_one(dict(user))
    else:
        await db.users.update_one(
            {"email": email},
            {"$set": {"name": data.get("name", ""), "picture": data.get("picture", "")}},
        )

    session_token = data["session_token"]
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    await db.user_sessions.update_one(
        {"session_token": session_token},
        {"$set": {
            "user_id": user["user_id"],
            "session_token": session_token,
            "expires_at": expires_at.isoformat(),
            "created_at": now_iso(),
        }},
        upsert=True,
    )

    response.set_cookie(
        key="session_token", value=session_token, httponly=True,
        secure=True, samesite="none", path="/", max_age=7 * 24 * 60 * 60,
    )
    is_admin = email.strip().lower() == ADMIN_EMAIL
    return {"user_id": user["user_id"], "email": email, "name": user.get("name", ""),
            "picture": user.get("picture", ""), "is_admin": is_admin}


@api_router.get("/auth/me")
async def auth_me(request: Request, authorization: Optional[str] = Header(None)):
    user = await get_current_user(request, authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return {"user_id": user["user_id"], "email": user["email"], "name": user.get("name", ""),
            "picture": user.get("picture", ""),
            "is_admin": user.get("email", "").strip().lower() == ADMIN_EMAIL}


@api_router.post("/auth/logout")
async def auth_logout(request: Request, response: Response):
    token = request.cookies.get("session_token")
    if token:
        await db.user_sessions.delete_one({"session_token": token})
    response.delete_cookie("session_token", path="/")
    return {"ok": True}


# ---------- Media routes ----------
class MediaOut(BaseModel):
    id: str
    title: str
    original_filename: str
    content_type: str
    category: str
    size: int
    created_at: str


def _serialize_media(doc):
    return {
        "id": doc["id"], "title": doc.get("title", ""),
        "original_filename": doc["original_filename"],
        "content_type": doc["content_type"], "category": doc["category"],
        "size": doc["size"], "created_at": doc["created_at"],
    }


@api_router.post("/media/upload")
async def upload_media(file: UploadFile = File(...), title: str = Form(""), context: str = Form("gallery"), admin=Depends(require_admin)):
    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else "bin"
    content_type = file.content_type or MIME_TYPES.get(ext, "application/octet-stream")
    if context == "logo":
        category = "logo"
    else:
        category = "image" if content_type.startswith("image/") else "document"
    media_id = str(uuid.uuid4())
    path = f"{APP_NAME}/uploads/{media_id}.{ext}"
    data = await file.read()
    try:
        result = put_object(path, data, content_type)
    except Exception as e:
        logger.error(f"Upload failed: {e}")
        raise HTTPException(status_code=502, detail="File storage upload failed")
    doc = {
        "id": media_id,
        "storage_path": result["path"],
        "title": title or file.filename,
        "original_filename": file.filename,
        "content_type": content_type,
        "category": category,
        "size": result.get("size", len(data)),
        "is_deleted": False,
        "created_at": now_iso(),
    }
    await db.media.insert_one(dict(doc))
    return _serialize_media(doc)


@api_router.get("/media", response_model=List[MediaOut])
async def list_gallery():
    docs = await db.media.find({"category": "image", "is_deleted": False}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [_serialize_media(d) for d in docs]


@api_router.get("/media/all", response_model=List[MediaOut])
async def list_all_media(admin=Depends(require_admin)):
    docs = await db.media.find({"category": {"$in": ["image", "document"]}, "is_deleted": False}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [_serialize_media(d) for d in docs]


@api_router.delete("/media/{media_id}")
async def delete_media(media_id: str, admin=Depends(require_admin)):
    res = await db.media.update_one({"id": media_id}, {"$set": {"is_deleted": True}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


@api_router.get("/files/{media_id}")
async def serve_file(media_id: str, request: Request, authorization: Optional[str] = Header(None)):
    record = await db.media.find_one({"id": media_id, "is_deleted": False}, {"_id": 0})
    if not record:
        raise HTTPException(status_code=404, detail="File not found")
    # Images are public (gallery). Documents require admin.
    # Images and partner logos are public. Documents require admin.
    if record["category"] not in ("image", "logo"):
        user = await get_current_user(request, authorization)
        if not user or user.get("email", "").strip().lower() != ADMIN_EMAIL:
            raise HTTPException(status_code=403, detail="Admin access only")
    data, content_type = get_object(record["storage_path"])
    return Response(content=data, media_type=record.get("content_type", content_type))


# ---------- Partner routes ----------
class PartnerIn(BaseModel):
    name: str
    country: Optional[str] = ""
    industry: Optional[str] = ""
    description: Optional[str] = ""
    website: Optional[str] = ""
    logo_media_id: Optional[str] = None
    featured: bool = False
    order: Optional[int] = None


def _serialize_partner(doc):
    return {
        "id": doc["id"], "name": doc["name"], "country": doc.get("country", ""),
        "industry": doc.get("industry", ""), "description": doc.get("description", ""),
        "website": doc.get("website", ""), "logo_media_id": doc.get("logo_media_id"),
        "featured": doc.get("featured", False), "order": doc.get("order", 0),
    }


@api_router.get("/partners")
async def list_partners():
    docs = await db.partners.find({"is_deleted": False}, {"_id": 0}).sort([("order", 1), ("created_at", 1)]).to_list(500)
    return [_serialize_partner(d) for d in docs]


@api_router.post("/partners")
async def create_partner(payload: PartnerIn, admin=Depends(require_admin)):
    order = payload.order
    if order is None:
        last = await db.partners.find({"is_deleted": False}, {"order": 1, "_id": 0}).sort("order", -1).limit(1).to_list(1)
        order = (last[0]["order"] + 1) if last else 0
    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name, "country": payload.country, "industry": payload.industry,
        "description": payload.description, "website": payload.website,
        "logo_media_id": payload.logo_media_id, "featured": payload.featured,
        "order": order, "is_deleted": False, "created_at": now_iso(),
    }
    await db.partners.insert_one(dict(doc))
    return _serialize_partner(doc)


@api_router.put("/partners/{partner_id}")
async def update_partner(partner_id: str, payload: PartnerIn, admin=Depends(require_admin)):
    update = {k: v for k, v in payload.model_dump().items() if v is not None}
    res = await db.partners.update_one({"id": partner_id, "is_deleted": False}, {"$set": update})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Partner not found")
    doc = await db.partners.find_one({"id": partner_id}, {"_id": 0})
    return _serialize_partner(doc)


@api_router.delete("/partners/{partner_id}")
async def delete_partner(partner_id: str, admin=Depends(require_admin)):
    res = await db.partners.update_one({"id": partner_id}, {"$set": {"is_deleted": True}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Partner not found")
    return {"ok": True}


class ReorderIn(BaseModel):
    ids: List[str]


@api_router.post("/partners/reorder")
async def reorder_partners(payload: ReorderIn, admin=Depends(require_admin)):
    for idx, pid in enumerate(payload.ids):
        await db.partners.update_one({"id": pid}, {"$set": {"order": idx}})
    return {"ok": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def startup():
    try:
        init_storage()
        logger.info("Storage initialized")
    except Exception as e:
        logger.error(f"Storage init failed: {e}")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

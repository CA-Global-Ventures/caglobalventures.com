"""Backend tests for auth + RBAC + media (Gallery/Admin) endpoints."""
import os
import io
import uuid
import pytest
import requests
from pathlib import Path

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    envp = Path("/app/frontend/.env")
    if envp.exists():
        for line in envp.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")

API = f"{BASE_URL}/api"
ADMIN_TOKEN = "TEST_ADMIN_TOKEN"
NON_ADMIN_TOKEN = "TEST_NONADMIN_TOKEN"

PNG_BYTES = (
    b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01"
    b"\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\x0cIDATx\x9cc\xf8\xcf\xc0"
    b"\x00\x00\x00\x03\x00\x01\x5c\xcd\xff\x69\x00\x00\x00\x00IEND\xaeB`\x82"
)


@pytest.fixture(scope="module")
def s():
    return requests.Session()


def admin_headers():
    return {"Authorization": f"Bearer {ADMIN_TOKEN}"}


def nonadmin_headers():
    return {"Authorization": f"Bearer {NON_ADMIN_TOKEN}"}


# ------------- Auth ----------------
class TestAuth:
    def test_me_no_session_401(self, s):
        r = s.get(f"{API}/auth/me")
        assert r.status_code == 401

    def test_session_missing_header_400(self, s):
        r = s.post(f"{API}/auth/session")
        assert r.status_code == 400

    def test_me_admin_is_admin_true(self, s):
        r = s.get(f"{API}/auth/me", headers=admin_headers())
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["email"].lower() == "info.caventuresab@gmail.com"
        assert d["is_admin"] is True

    def test_me_nonadmin_is_admin_false(self, s):
        r = s.get(f"{API}/auth/me", headers=nonadmin_headers())
        assert r.status_code == 200
        assert r.json()["is_admin"] is False


# ------------- RBAC ----------------
class TestRBAC:
    def test_nonadmin_media_all_403(self, s):
        r = s.get(f"{API}/media/all", headers=nonadmin_headers())
        assert r.status_code == 403

    def test_nonadmin_upload_403(self, s):
        files = {"file": ("x.png", PNG_BYTES, "image/png")}
        r = s.post(f"{API}/media/upload", headers=nonadmin_headers(),
                   files=files, data={"title": "no"})
        assert r.status_code == 403

    def test_nonadmin_delete_403(self, s):
        r = s.delete(f"{API}/media/does-not-matter", headers=nonadmin_headers())
        assert r.status_code == 403

    def test_anonymous_media_all_401(self, s):
        r = s.get(f"{API}/media/all")
        assert r.status_code == 401


# ------------- Media ----------------
@pytest.fixture(scope="module")
def uploaded_image(s):
    files = {"file": ("TEST_image.png", PNG_BYTES, "image/png")}
    r = s.post(f"{API}/media/upload", headers=admin_headers(),
               files=files, data={"title": "TEST Salmon"})
    assert r.status_code == 200, r.text
    d = r.json()
    assert d["category"] == "image"
    return d


@pytest.fixture(scope="module")
def uploaded_document(s):
    files = {"file": ("TEST_doc.txt", b"Hello TEST document", "text/plain")}
    r = s.post(f"{API}/media/upload", headers=admin_headers(),
               files=files, data={"title": "TEST Doc"})
    assert r.status_code == 200, r.text
    d = r.json()
    assert d["category"] == "document"
    return d


class TestMedia:
    def test_image_appears_in_public_gallery(self, s, uploaded_image):
        r = s.get(f"{API}/media")
        assert r.status_code == 200
        ids = [m["id"] for m in r.json()]
        assert uploaded_image["id"] in ids

    def test_image_appears_in_admin_all(self, s, uploaded_image):
        r = s.get(f"{API}/media/all", headers=admin_headers())
        assert r.status_code == 200
        ids = [m["id"] for m in r.json()]
        assert uploaded_image["id"] in ids

    def test_document_not_in_public(self, s, uploaded_document):
        r = s.get(f"{API}/media")
        assert r.status_code == 200
        ids = [m["id"] for m in r.json()]
        assert uploaded_document["id"] not in ids

    def test_document_in_admin_all(self, s, uploaded_document):
        r = s.get(f"{API}/media/all", headers=admin_headers())
        ids = [m["id"] for m in r.json()]
        assert uploaded_document["id"] in ids

    def test_serve_image_public_ok(self, s, uploaded_image):
        r = s.get(f"{API}/files/{uploaded_image['id']}")
        assert r.status_code == 200
        assert r.headers.get("content-type", "").startswith("image/")

    def test_serve_document_anonymous_403(self, s, uploaded_document):
        r = s.get(f"{API}/files/{uploaded_document['id']}")
        assert r.status_code == 403

    def test_serve_document_nonadmin_403(self, s, uploaded_document):
        r = s.get(f"{API}/files/{uploaded_document['id']}", headers=nonadmin_headers())
        assert r.status_code == 403

    def test_serve_document_admin_ok(self, s, uploaded_document):
        r = s.get(f"{API}/files/{uploaded_document['id']}", headers=admin_headers())
        assert r.status_code == 200

    def test_delete_media_soft(self, s):
        # Upload an ephemeral image to delete
        files = {"file": ("TEST_todel.png", PNG_BYTES, "image/png")}
        r = s.post(f"{API}/media/upload", headers=admin_headers(),
                   files=files, data={"title": "TEST Delete Me"})
        assert r.status_code == 200
        mid = r.json()["id"]

        r2 = s.delete(f"{API}/media/{mid}", headers=admin_headers())
        assert r2.status_code == 200

        # Should not be present in admin list
        r3 = s.get(f"{API}/media/all", headers=admin_headers())
        assert mid not in [m["id"] for m in r3.json()]

    def test_delete_unknown_404(self, s):
        r = s.delete(f"{API}/media/{uuid.uuid4()}", headers=admin_headers())
        assert r.status_code == 404


# ------------- Public marketing still works ----------------
class TestPublic:
    def test_contact_public_ok(self, s):
        payload = {
            "name": "TEST_person",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "message": "TEST",
        }
        r = s.post(f"{API}/contact", json=payload)
        assert r.status_code == 200

    def test_newsletter_duplicate_409(self, s):
        email = f"news_{uuid.uuid4().hex[:8]}@example.com"
        r1 = s.post(f"{API}/newsletter", json={"email": email})
        assert r1.status_code == 200
        r2 = s.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 409

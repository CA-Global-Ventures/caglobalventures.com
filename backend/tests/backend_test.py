"""Backend API tests for CA Ventures - quote, contact, newsletter endpoints."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # Fallback: read from frontend .env
    from pathlib import Path
    envp = Path("/app/frontend/.env")
    if envp.exists():
        for line in envp.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------- Root --------
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


# -------- Quote --------
class TestQuote:
    def test_create_quote_and_persist(self, client):
        payload = {
            "name": "TEST_John",
            "company": "TEST Co",
            "country": "SE",
            "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "+46-000",
            "inquiry_type": "Wholesale",
            "message": "TEST quote message",
        }
        r = client.post(f"{API}/quote", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert "id" in data and "created_at" in data
        qid = data["id"]

        # GET list & verify persistence
        r2 = client.get(f"{API}/quote")
        assert r2.status_code == 200
        ids = [q["id"] for q in r2.json()]
        assert qid in ids

    def test_quote_missing_email_returns_422(self, client):
        r = client.post(f"{API}/quote", json={"name": "X", "message": "no email"})
        assert r.status_code == 422

    def test_quote_invalid_email_returns_422(self, client):
        r = client.post(f"{API}/quote", json={"name": "X", "email": "not-an-email", "message": "m"})
        assert r.status_code == 422


# -------- Contact --------
class TestContact:
    def test_create_contact_and_persist(self, client):
        payload = {
            "name": "TEST_Contact",
            "email": f"contact_{uuid.uuid4().hex[:8]}@example.com",
            "message": "TEST contact message",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == payload["email"]
        assert data["inquiry_type"] == "General"
        cid = data["id"]

        r2 = client.get(f"{API}/contact")
        assert r2.status_code == 200
        assert cid in [c["id"] for c in r2.json()]

    def test_contact_missing_message_422(self, client):
        r = client.post(f"{API}/contact", json={"name": "n", "email": "a@b.com"})
        assert r.status_code == 422


# -------- Newsletter --------
class TestNewsletter:
    def test_newsletter_subscribe_and_duplicate_409(self, client):
        email = f"news_{uuid.uuid4().hex[:8]}@example.com"
        r = client.post(f"{API}/newsletter", json={"email": email})
        assert r.status_code == 200, r.text
        assert r.json()["email"] == email

        # duplicate
        r2 = client.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 409

    def test_newsletter_invalid_email_422(self, client):
        r = client.post(f"{API}/newsletter", json={"email": "bad"})
        assert r.status_code == 422

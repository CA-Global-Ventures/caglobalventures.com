"""Backend API tests for CA Global Ventures.

Covers: root, contact (incl email send + admin listing), newsletter, partners GET,
and RBAC gating on /api/media/all + /api/partners mutations.
"""
import os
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
NONADMIN_TOKEN = "TEST_NONADMIN_TOKEN"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def admin_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json",
                      "Authorization": f"Bearer {ADMIN_TOKEN}"})
    return s


@pytest.fixture(scope="module")
def nonadmin_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json",
                      "Authorization": f"Bearer {NONADMIN_TOKEN}"})
    return s


# -------- Root --------
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


# -------- Contact --------
class TestContact:
    def test_create_contact_full_payload_and_persist(self, client, admin_client):
        payload = {
            "name": "TEST_FullContact",
            "email": f"full_{uuid.uuid4().hex[:8]}@example.com",
            "phone": "+46793325345",
            "company": "TEST Co",
            "country": "Sweden",
            "inquiry_type": "Digital & Consumer Services",
            "message": "TEST full payload message",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        for k in ("name", "email", "phone", "company", "country", "inquiry_type", "message"):
            assert data[k] == payload[k], f"{k} mismatch"
        assert "id" in data and "created_at" in data
        cid = data["id"]

        # admin can list -> persistence check
        r2 = admin_client.get(f"{API}/contact")
        assert r2.status_code == 200
        ids = [c["id"] for c in r2.json()]
        assert cid in ids

    def test_create_contact_required_only(self, client):
        payload = {
            "name": "TEST_MinContact",
            "email": f"min_{uuid.uuid4().hex[:8]}@example.com",
            "message": "TEST minimum fields",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["inquiry_type"] == "General"
        assert data.get("phone") in (None, "")
        assert data.get("company") in (None, "")

    def test_contact_missing_message_422(self, client):
        r = client.post(f"{API}/contact", json={"name": "n", "email": "a@b.com"})
        assert r.status_code == 422

    def test_contact_invalid_email_422(self, client):
        r = client.post(f"{API}/contact", json={"name": "n", "email": "bad", "message": "x"})
        assert r.status_code == 422

    def test_list_contacts_requires_auth(self, client):
        r = client.get(f"{API}/contact")
        assert r.status_code == 401

    def test_list_contacts_non_admin_403(self, nonadmin_client):
        r = nonadmin_client.get(f"{API}/contact")
        assert r.status_code == 403


# -------- Newsletter --------
class TestNewsletter:
    def test_newsletter_subscribe_and_duplicate_409(self, client):
        email = f"news_{uuid.uuid4().hex[:8]}@example.com"
        r = client.post(f"{API}/newsletter", json={"email": email})
        assert r.status_code == 200, r.text
        assert r.json()["email"] == email

        r2 = client.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 409

    def test_newsletter_invalid_email_422(self, client):
        r = client.post(f"{API}/newsletter", json={"email": "bad"})
        assert r.status_code == 422


# -------- Partners (public GET) --------
class TestPartnersPublic:
    def test_partners_public_get(self, client):
        r = client.get(f"{API}/partners")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# -------- RBAC gating --------
class TestRBAC:
    def test_media_all_requires_auth(self, client):
        r = client.get(f"{API}/media/all")
        assert r.status_code == 401

    def test_media_all_non_admin_403(self, nonadmin_client):
        r = nonadmin_client.get(f"{API}/media/all")
        assert r.status_code == 403

    def test_media_all_admin_ok(self, admin_client):
        r = admin_client.get(f"{API}/media/all")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_media_public_gallery_no_auth(self, client):
        r = client.get(f"{API}/media")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_partner_create_requires_auth(self, client):
        r = client.post(f"{API}/partners", json={"name": "X"})
        assert r.status_code == 401

    def test_partner_create_non_admin_403(self, nonadmin_client):
        r = nonadmin_client.post(f"{API}/partners", json={"name": "X"})
        assert r.status_code == 403

    def test_partner_delete_requires_auth(self, client):
        r = client.delete(f"{API}/partners/does-not-exist")
        assert r.status_code == 401

    def test_partner_reorder_requires_auth(self, client):
        r = client.post(f"{API}/partners/reorder", json={"ids": []})
        assert r.status_code == 401


# -------- Cleanup --------
def test_zz_cleanup(admin_client):
    """Soft-cleanup: delete TEST_ contacts & newsletter subs via Mongo."""
    import subprocess
    subprocess.run([
        "mongosh", "--quiet", "--eval",
        """db=db.getSiblingDB('test_database');
           db.contacts.deleteMany({name:/^TEST_/});
           db.newsletter_subscribers.deleteMany({email:/^news_/});"""
    ], check=False)

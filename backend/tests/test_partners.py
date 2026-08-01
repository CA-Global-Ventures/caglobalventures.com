"""Backend tests for Global Business Partners feature and logo-upload exclusion."""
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
ADMIN = {"Authorization": "Bearer TEST_ADMIN_TOKEN"}
NONADMIN = {"Authorization": "Bearer TEST_NONADMIN_TOKEN"}

PNG = (
    b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01"
    b"\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\x0cIDATx\x9cc\xf8\xcf\xc0"
    b"\x00\x00\x00\x03\x00\x01\x5c\xcd\xff\x69\x00\x00\x00\x00IEND\xaeB`\x82"
)


@pytest.fixture(scope="module")
def s():
    return requests.Session()


@pytest.fixture(scope="module")
def created_ids():
    ids = []
    yield ids
    # Cleanup: hard-delete via admin soft-delete
    for pid in ids:
        try:
            requests.delete(f"{API}/partners/{pid}", headers=ADMIN, timeout=10)
        except Exception:
            pass


# --------- RBAC ---------
class TestPartnersRBAC:
    def test_get_public_ok(self, s):
        r = s.get(f"{API}/partners")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_post_anonymous_401(self, s):
        r = s.post(f"{API}/partners", json={"name": "x"})
        assert r.status_code == 401

    def test_post_nonadmin_403(self, s):
        r = s.post(f"{API}/partners", json={"name": "x"}, headers=NONADMIN)
        assert r.status_code == 403

    def test_put_anonymous_401(self, s):
        r = s.put(f"{API}/partners/xxx", json={"name": "y"})
        assert r.status_code == 401

    def test_put_nonadmin_403(self, s):
        r = s.put(f"{API}/partners/xxx", json={"name": "y"}, headers=NONADMIN)
        assert r.status_code == 403

    def test_delete_anonymous_401(self, s):
        r = s.delete(f"{API}/partners/xxx")
        assert r.status_code == 401

    def test_delete_nonadmin_403(self, s):
        r = s.delete(f"{API}/partners/xxx", headers=NONADMIN)
        assert r.status_code == 403

    def test_reorder_anonymous_401(self, s):
        r = s.post(f"{API}/partners/reorder", json={"ids": []})
        assert r.status_code == 401

    def test_reorder_nonadmin_403(self, s):
        r = s.post(f"{API}/partners/reorder", json={"ids": []}, headers=NONADMIN)
        assert r.status_code == 403


# --------- CRUD ---------
class TestPartnersCRUD:
    def test_create_partner_auto_order(self, s, created_ids):
        payload = {
            "name": "TEST_PartnerA", "country": "SE", "industry": "Seafood",
            "description": "TEST partner A", "website": "https://example.com/a",
            "featured": False,
        }
        r = s.post(f"{API}/partners", json=payload, headers=ADMIN)
        assert r.status_code == 200, r.text
        d = r.json()
        for k in ("id", "name", "country", "industry", "description", "website",
                  "logo_media_id", "featured", "order"):
            assert k in d
        assert d["name"] == "TEST_PartnerA"
        created_ids.append(d["id"])

        # Second partner should have order > first
        r2 = s.post(f"{API}/partners", json={**payload, "name": "TEST_PartnerB"}, headers=ADMIN)
        assert r2.status_code == 200
        d2 = r2.json()
        created_ids.append(d2["id"])
        assert d2["order"] >= d["order"]

    def test_list_sorted_by_order(self, s, created_ids):
        r = s.get(f"{API}/partners")
        assert r.status_code == 200
        rows = [p for p in r.json() if p["id"] in created_ids]
        assert rows == sorted(rows, key=lambda p: p["order"])

    def test_update_partner(self, s, created_ids):
        pid = created_ids[0]
        r = s.put(f"{API}/partners/{pid}",
                  json={"name": "TEST_PartnerA_upd", "industry": "Aquaculture", "featured": True},
                  headers=ADMIN)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["name"] == "TEST_PartnerA_upd"
        assert d["industry"] == "Aquaculture"
        assert d["featured"] is True

    def test_update_unknown_404(self, s):
        r = s.put(f"{API}/partners/{uuid.uuid4()}",
                  json={"name": "x"}, headers=ADMIN)
        assert r.status_code == 404

    def test_reorder_reverses_order(self, s, created_ids):
        ids = list(reversed(created_ids[:2]))
        r = s.post(f"{API}/partners/reorder", json={"ids": ids}, headers=ADMIN)
        assert r.status_code == 200
        r2 = s.get(f"{API}/partners")
        rows = [p for p in r2.json() if p["id"] in ids]
        rows_sorted = sorted(rows, key=lambda p: p["order"])
        # Now the first entry in ids should have the lowest order
        assert rows_sorted[0]["id"] == ids[0]

    def test_delete_and_verify(self, s, created_ids):
        pid = created_ids[-1]
        r = s.delete(f"{API}/partners/{pid}", headers=ADMIN)
        assert r.status_code == 200
        r2 = s.get(f"{API}/partners")
        assert pid not in [p["id"] for p in r2.json()]
        created_ids.remove(pid)

    def test_delete_unknown_404(self, s):
        r = s.delete(f"{API}/partners/{uuid.uuid4()}", headers=ADMIN)
        assert r.status_code == 404


# --------- Logo upload behaviour ---------
class TestLogoMedia:
    def test_logo_upload_excluded_from_gallery_and_admin_all(self, s):
        files = {"file": ("TEST_logo.png", PNG, "image/png")}
        r = s.post(f"{API}/media/upload", headers=ADMIN,
                   files=files, data={"title": "TEST Logo", "context": "logo"})
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["category"] == "logo"
        mid = d["id"]

        # Public serve OK
        rs = s.get(f"{API}/files/{mid}")
        assert rs.status_code == 200
        assert rs.headers.get("content-type", "").startswith("image/")

        # NOT in public gallery
        rg = s.get(f"{API}/media")
        assert mid not in [m["id"] for m in rg.json()]

        # NOT in admin gallery /media/all
        ra = s.get(f"{API}/media/all", headers=ADMIN)
        assert mid not in [m["id"] for m in ra.json()]

        # cleanup
        s.delete(f"{API}/media/{mid}", headers=ADMIN)

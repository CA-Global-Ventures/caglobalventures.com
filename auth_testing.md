# Auth-Gated App Testing Playbook (Emergent Google Auth)

App uses **Emergent-managed Google Auth**. Admin area at `/admin`. Only `info.caventuresab@gmail.com` gets admin (upload/manage). Gallery images are public; documents are admin-only.

## Step 1: Create Test Admin User & Session (MongoDB)
```
mongosh --quiet --eval "
db = db.getSiblingDB('test_database');
var uid = 'user_testadmin';
db.users.insertOne({user_id: uid, email:'info.caventuresab@gmail.com', name:'Admin', picture:'', created_at:new Date().toISOString()});
db.user_sessions.insertOne({user_id: uid, session_token:'TEST_TOKEN', expires_at: new Date(Date.now()+7*24*3600*1000).toISOString(), created_at:new Date().toISOString()});
"
```
For a NON-admin test, use a different email (e.g. someone@example.com) → should get 403 on admin endpoints and see "Access restricted".

## Step 2: Backend API tests
```
# auth (expect user JSON with is_admin:true)
curl -X GET "$URL/api/auth/me" -H "Authorization: Bearer TEST_TOKEN"
# upload image (admin) — appears in public gallery
curl -X POST "$URL/api/media/upload" -H "Authorization: Bearer TEST_TOKEN" -F "file=@/tmp/test.png" -F "title=Salmon"
# public gallery (no auth) — returns images only
curl "$URL/api/media"
# admin list all (auth) — images + documents
curl "$URL/api/media/all" -H "Authorization: Bearer TEST_TOKEN"
# serve image (public) — 200 image/*
curl -o /dev/null -w "%{http_code}" "$URL/api/files/{id}"
# delete (soft) admin
curl -X DELETE "$URL/api/media/{id}" -H "Authorization: Bearer TEST_TOKEN"
```

## Step 3: Browser testing
Set cookie `session_token` = TEST_TOKEN (domain = app host, path=/, httpOnly, secure, sameSite None), then visit `/admin`.
- Admin email → dashboard with upload + media library.
- Non-admin email → "Access restricted".
- No cookie → "Admin Sign In" screen with "Continue with Google".

## Notes
- Callback detection uses `location.hash` in `App.js` Shell (renders `AuthCallback`).
- `/api/auth/session` exchanges `X-Session-ID` for a session_token cookie.
- Cleanup: `db.users.deleteMany({user_id:'user_testadmin'}); db.user_sessions.deleteMany({session_token:'TEST_TOKEN'}); db.media.deleteMany({original_filename:'test.png'})`

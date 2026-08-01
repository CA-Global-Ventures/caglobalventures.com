# CA Ventures AB — Company Website

A modern, responsive marketing website for **CA Ventures AB**, a newly established Sweden-based company. Built with a React frontend, a FastAPI backend, and MongoDB. Includes an admin area (Google login) for managing a media gallery and a dynamic "Our Global Business Partners" section.

## Tech Stack
- **Frontend:** React 19, React Router, Tailwind CSS, shadcn/ui, framer-motion, Lenis
- **Backend:** FastAPI (Python), Motor (async MongoDB)
- **Database:** MongoDB
- **Auth:** Emergent-managed Google Auth (admin allowlisted by email)
- **Storage:** Emergent object storage (images + documents)

## Project Structure
```
/app
├── backend/
│   ├── server.py            # FastAPI app (all routes prefixed with /api)
│   ├── requirements.txt     # Python dependencies
│   └── .env.example         # Backend env template
├── frontend/
│   ├── src/                 # React source (pages, components, context, lib)
│   ├── public/              # Static assets, sitemap.xml, robots.txt
│   ├── package.json         # Node dependencies
│   └── .env.example         # Frontend env template
└── README.md
```

## Getting Started (Local Development)

### 1. Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env          # then fill in the values
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### 2. Frontend
```bash
cd frontend
yarn install                  # use yarn (not npm)
cp .env.example .env          # then fill in the values
yarn start
```

The frontend calls the backend using `REACT_APP_BACKEND_URL` and every backend route is prefixed with `/api`.

## Environment Variables
See `backend/.env.example` and `frontend/.env.example`. Never commit real `.env` files — only the `.env.example` templates.

## Key Features
- Multi-section homepage (hero, services, why-choose-us, vision & mission, partners, CTA)
- About, Services, Gallery, Contact (with Google Maps + call/email/WhatsApp), Legal pages
- Contact form and newsletter signup persisted to MongoDB
- GDPR cookie consent banner
- **Admin area** (`/admin`, Google login): upload/manage media, manage business partners (add/edit/remove/reorder)
- SEO: per-page meta, `sitemap.xml`, `robots.txt`

## API Overview (prefix `/api`)
| Method | Endpoint | Access |
|---|---|---|
| POST | `/contact` | public |
| POST | `/newsletter` | public |
| GET | `/media` | public (gallery images) |
| GET | `/files/{id}` | public (images/logos), admin (documents) |
| GET | `/partners` | public |
| POST/PUT/DELETE | `/partners*`, `/partners/reorder` | admin |
| POST | `/media/upload`, `/media/all`, DELETE `/media/{id}` | admin |
| POST | `/auth/session`, GET `/auth/me`, POST `/auth/logout` | auth |

## Deployment
This is a full-stack app (Python backend + database), so **GitHub Pages will not run it** (static hosting only). Use a full-stack host (Emergent deployment, or e.g. Vercel + Railway/Render). Set all environment variables in your host's dashboard.

## License
© 2026 CA Ventures AB. All Rights Reserved.

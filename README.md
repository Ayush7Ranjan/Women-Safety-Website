# Suraksha Women Safety Platform

This project extends the existing `wsw` frontend instead of replacing it. The original homepage, cards, hero section, navbar style, and Suraksha branding are preserved. New backend APIs and extra pages were added around the existing design.

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Auth: JWT and bcrypt password hashing
- Maps: Leaflet.js with OpenStreetMap

## Install

Open a terminal in this folder:

```bash
cd "C:\Users\aayus\OneDrive\Desktop\project\HCJ PROJECT\wsw"
npm.cmd install
```

## MongoDB Setup

Use local MongoDB:

```env
MONGO_URI=mongodb://127.0.0.1:27017/suraksha_wsw
```

Start MongoDB before using signup, login, contacts, SOS, reports, or admin data.

If using MongoDB Atlas, replace `MONGO_URI` in `.env` with your Atlas connection string.

## Run

```bash
npm.cmd start
```

Open:

```text
http://localhost:5000
```

## Admin Login

```text
Email: admin@suraksha.com
Password: admin123
```

You can change these in `.env`.

## Main Pages

- `index.html` - existing homepage, improved with links/actions
- `pages/signup.html`
- `pages/login.html`
- `pages/dashboard.html`
- `pages/contacts.html`
- `pages/sos.html`
- `pages/report.html`
- `pages/tips.html`
- `pages/admin-login.html`
- `pages/admin-dashboard.html`

## API Routes

Auth:

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

Contacts:

```text
GET    /api/contacts
POST   /api/contacts
DELETE /api/contacts/:id
```

SOS:

```text
POST /api/sos
GET  /api/sos/mine
```

Reports:

```text
POST /api/reports
GET  /api/reports/mine
```

Admin:

```text
POST  /api/admin/login
GET   /api/admin/stats
GET   /api/admin/users
GET   /api/admin/sos-alerts
PATCH /api/admin/sos-alerts/:id/resolve
GET   /api/admin/reports
```

## Notes

- Browser location, microphone, and camera features require user permission.
- Leaflet maps use OpenStreetMap and do not require a paid API key.
- The project is ready for local demo after MongoDB is running.

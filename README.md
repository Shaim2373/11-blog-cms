# Draftline CMS — Article Management MVP

A responsive article management portfolio MVP with a Node.js API and SQLite persistence.

## Implemented
- Create, edit, delete and search article records
- Title, summary and status fields
- Backend API persistence using SQLite
- Register/login interface and bearer-token storage
- Optional API authentication enforcement
- Responsive interface and safe text rendering

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

## API
- `GET /api/health`
- `GET /api/articles?q=keyword`
- `GET /api/articles/:id`
- `POST /api/articles` — `{"title":"Article title","summary":"Short summary","status":"draft"}`
- `PATCH /api/articles/:id`
- `DELETE /api/articles/:id`
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`

## Authentication and data
Authentication is optional by default. Set `AUTH_REQUIRED=true` and a random `SESSION_SECRET` of at least 32 characters to protect article API routes. Articles use `data/app.sqlite`; password hashes use `data/users.json`.

Bash:
```bash
AUTH_REQUIRED=true SESSION_SECRET="replace-with-a-random-secret-at-least-32-chars" npm start
```

PowerShell:
```powershell
$env:AUTH_REQUIRED="true"
$env:SESSION_SECRET="replace-with-a-random-secret-at-least-32-chars"
npm start
```

## Not included yet
All authenticated users currently share the same dataset; per-user record ownership/isolation is not implemented. Rich-text editing, image/media uploads, slug generation, public publishing pages, roles/permissions, version history and per-user content isolation. This is not a production CMS.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite · Node test runner

## License
MIT

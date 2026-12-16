# Draftline CMS — Blog Content Management

A responsive full-stack blog content management portfolio application.

## Features
- Create, edit, publish and delete articles
- Search/filter article records
- Draft/published status field
- Node.js REST API with request validation
- SQLite article persistence
- Register/login interface with bearer-token storage
- Optional API authentication enforcement

The browser UI reads and writes article records through the backend API. The browser stores only the optional session token.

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

## Authentication and storage
Authentication is optional by default. To require a valid bearer token for article API routes, set `AUTH_REQUIRED=true` and provide a random `SESSION_SECRET` of at least 32 characters.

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

Article records use SQLite in `data/app.sqlite`; account hashes are stored in `data/users.json`.

## Scope
Authenticated accounts currently share the same application workspace; per-user tenant/record ownership isolation is not implemented. This is a portfolio CMS MVP, not a production publishing platform. Add HTTPS, authorization roles, backups, rate limiting and monitoring before public deployment.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite · Node test runner

## License
MIT

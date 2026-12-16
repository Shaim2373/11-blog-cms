# Draftline CMS — Blog Content Management

Responsive blog CMS interface with browser-local interactions and a separately testable Node.js API.

## Browser UI
- Create, edit, publish and delete article drafts
- Filter draft and published content
- Local browser persistence using localStorage

The browser UI currently stores content in localStorage; it is **not yet wired to the REST API**.

## REST API
The Node.js API provides article CRUD, search, validation, SQLite persistence, health checks, and optional bearer-token authentication.

- `GET /api/health`
- `GET /api/articles?q=keyword`
- `GET /api/articles/:id`
- `POST /api/articles` — `{"title":"Article title","summary":"Short summary","status":"draft"}`
- `PATCH /api/articles/:id`
- `DELETE /api/articles/:id`
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`

## Run and test
Requirements: Node.js 20+ and npm.

```bash
npm install
npm test
npm start
```

Open http://localhost:3000. The API is available under `/api`.

To require authentication for article API routes, set a random `SESSION_SECRET` of at least 32 characters and enable `AUTH_REQUIRED=true` before starting the server.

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

User credentials are stored in `data/users.json`; article records use SQLite in `data/app.sqlite`.

## Limitations
The browser UI and API are separate at this version. Authentication is optional unless enabled. This is a portfolio CMS MVP, not a production publishing platform.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite

## License
MIT

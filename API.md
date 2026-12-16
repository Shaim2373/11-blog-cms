# REST API

Base URL: `http://localhost:3000`

- `GET /api/health` health check
- `GET /api/articles?q=term` list/search
- `GET /api/articles/:id` retrieve one
- `POST /api/articles` create; required fields: `title`, `summary`, `status`
- `PATCH /api/articles/:id` partial update
- `DELETE /api/articles/:id` delete

Run `npm start` and `npm test`. Data persists in a local JSON file under `data/`. This is a development API: authentication, authorization, rate limiting, and production database support are not implemented yet. Do not expose it publicly as-is.

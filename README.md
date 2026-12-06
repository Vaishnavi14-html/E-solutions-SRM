# E-Solutions SRM — Project Portfolio Management

E-Solutions SRM is an academic project-management application. The repository retains the earlier project screens and now includes a clean React/Node.js full-stack MVP for managing a project register.

> **Status: v0.1 project portfolio foundation.** The current working module supports project creation, listing, search/filtering, status updates, and deletion. The earlier formulation budgets, COGS calculations, approvals, commercial workflows, and role-based administration are not yet connected to the new backend.

## Technology

### Frontend
- React 19
- TypeScript
- Vite 6
- Tailwind CSS utilities and Lucide icons

### Backend
- Node.js 20+
- Express 4 REST API
- SQLite via better-sqlite3
- Prepared SQL statements
- Node test runner and Supertest

## Implemented

- Project portfolio dashboard and summary metrics
- Create projects with owner, business unit, category, currency, budget, and dates
- Search projects and filter by status
- Update project lifecycle status
- Delete projects with confirmation
- Express API with server-side validation
- SQLite persistence and database constraints
- Automated API tests
- Vite proxy for local frontend/backend development

## Run locally

Requirements: Node.js 20+ and npm.

**Terminal 1 — install and start the API**

```bash
cd server
npm install
npm run dev
```

The API listens on http://127.0.0.1:4000.

**Terminal 2 — install and start the React frontend**

From the repository root:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally http://127.0.0.1:5173).

The SQLite database is created automatically at `server/data/projects.sqlite`. Set `DB_PATH` to use another local database file.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health |
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create a project |
| PATCH | `/api/projects/:id` | Update project status |
| DELETE | `/api/projects/:id` | Delete a project |

## Test and build

From the repository root:

```bash
npm --prefix server install
npm test
npm run build
```

## Repository layout

```text
App.tsx                 React project portfolio module
index.tsx               Frontend entry point
index.css               Application styling
server/
  src/app.js            Express routes and validation
  src/db.js             SQLite schema and connection
  src/index.js          API server entry point
  test/                 API tests
*.html                  Earlier static project workflow screens
```

## Security and production gaps

The current MVP is intended for local development. It does not implement user authentication, authorization, organization/tenant isolation, audit logging, CSRF protection, or production deployment controls. Do not enter confidential business data or expose this server publicly. Add identity, role permissions, audit history, backups, and a managed database before production use.

## Roadmap

1. **Current:** project register CRUD, lifecycle status, SQLite, API tests.
2. Add project initiation forms, approvals, timeline and milestone management.
3. Add COGS estimation, formulation budgets, commercial data, and P&L evaluation.
4. Add user authentication, role-based permissions, audit logs, and organization-level access.
5. Move to PostgreSQL, add Docker, API documentation, CI, and end-to-end tests.

The older screens are retained as reference material; their workflows are not claimed as integrated functionality.

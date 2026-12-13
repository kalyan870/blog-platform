# Blog Platform

[![GitHub repository](https://img.shields.io/badge/GitHub-kalyan870%2Fblog-platform-181717?style=flat-square&logo=github)](https://github.com/kalyan870/blog-platform) [![Primary language](https://img.shields.io/badge/Primary%20language-JavaScript-2563eb?style=flat-square)](https://github.com/kalyan870/blog-platform) [![Hosted preview](https://img.shields.io/badge/Hosted%20preview-Open-2ea44f?style=flat-square)](https://blog-platform-teal-mu.vercel.app)

BlogVerse is a full-stack publishing app with public reading, member-authored posts, and comments. Clerk owns user identity, the Express API validates session tokens, and Neon stores durable posts and comments. It has no upload workflow, so it does not add object storage.
**Live link:** [https://blog-platform-teal-mu.vercel.app](https://blog-platform-teal-mu.vercel.app)

## Architecture

![blog-platform architecture map](docs/images/blog-platform-architecture.png)

[Architecture notes](docs/architecture.md) · [Editable SVG](docs/images/blog-platform-architecture.svg)


```mermaid
flowchart LR
  Reader[Reader or author] --> UI[React + Vite]
  UI -->|Clerk session token| API[Express API]
  API -->|Verify identity| Clerk[Clerk]
  API -->|Server-only DATABASE_URL| Neon[Neon PostgreSQL]
  Neon --> Posts[(Posts and comments)]
```

## Configure

1. Create a Clerk app and choose its sign-in methods.
2. Create a Neon PostgreSQL database.
3. Apply [`server/database/migrations/0001_blog.sql`](server/database/migrations/0001_blog.sql) using Neon SQL Editor or `psql`.
4. Copy `client/.env.example` to `client/.env.local` and configure `VITE_CLERK_PUBLISHABLE_KEY`. Copy `server/.env.example` to `server/.env` and configure `CLERK_SECRET_KEY`, `DATABASE_URL`, and (when cross-origin) `CLIENT_ORIGINS`.
5. Add the client origin to Clerk's allowed origins and the API's `CLIENT_ORIGINS` allowlist when separate.

Keep `CLERK_SECRET_KEY` and `DATABASE_URL` only on the server. Never use a `VITE_` prefix for server secrets. Existing file-backed accounts cannot be safely mapped to Clerk users automatically; old JSON data is not imported.

## Run locally

From the repository root, install root and client dependencies, then run the API and client in separate terminals:

```bash
npm install
npm --prefix server install
npm --prefix client install
npm --prefix server run dev
npm --prefix client run dev
```

The API listens on port `5000`; Vite listens on port `3000` and proxies `/api` to the API.

## Verify

```bash
npm test
npm run build
```

Tests cover verified-owner enforcement and SQL parameterization. Live authentication and Neon persistence require owner-provisioned provider credentials and the applied migration.

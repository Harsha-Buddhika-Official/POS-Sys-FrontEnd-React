# NexaCore POS: Frontend

Web client for a retail Point of Sale system (currency: LKR). It works with a separate Spring Boot REST API.

## Features

**Cashier**
- Session-based login
- Start and end shift (blind cash close)
- Product search, category filter and barcode scanning
- Cart with product discounts
- Customer search and quick add
- Cash, card and split payments (card is taken on the bank terminal and recorded here)
- 80mm receipt printing
- Exchange by invoice number

**Admin**
- Product management, discounts and restocking
- Category management

**In progress:** return history, customer management, users, store settings, sales history and void, stock history, reports.

## Tech Stack

React, TypeScript, Vite, React Compiler, Tailwind CSS v4, MUI Icons, TanStack Query, React Router, Oxlint

## Architecture

Each feature is organised in layers:

```text
api → service → hook → UI
```

| Layer | Responsibility |
|---|---|
| api | HTTP calls only |
| service | Business rules and data mapping |
| hooks | Server state, caching and UI state |
| components / pages | Rendering |

```text
src/
├── app/          # routes, guards, providers
├── components/   # shared layout and UI
├── features/     # auth, shift, products, categories, sales, customers, returns, settings
├── hooks/        # shared hooks
└── lib/          # API client, env, money helpers
```

## Getting Started

**Requirements:** Node.js 20.19+ or 22.12+, and the backend API running.

```bash
npm install
cp .env.example .env
npm run dev
```

### Environment Variables Examples

| Variable | Example | Description |
|---|---|---|
| `DEV_SERVER_PORT` | `5173` | Dev server port |
| `BACKEND_URL` | `http://localhost:8080` | API target for the dev proxy |
| `VITE_API_BASE_URL` | `/api` | API base path used by the browser |

`VITE_` variables are public. Never put secrets in them.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build |
| `npm run lint` | Run Oxlint |

## Security

- HttpOnly session cookie; no tokens in browser storage
- CSRF token sent on every state-changing request
- Central handling of expired sessions
- Route guards are for user experience only; the API enforces permissions

## Deployment

Run `npm run build` and serve `dist/` over HTTPS from the same domain as the API, with `/api/*` reverse-proxied to the backend (for example with Caddy). Unknown paths must fall back to `index.html`.
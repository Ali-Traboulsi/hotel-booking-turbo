# Hotel Booking

A full-stack hotel search & booking prototype built with **Next.js 16**, **TypeScript**, and **Tailwind CSS** in a **Turborepo** monorepo.

**Live Demo:** [hotel-bookin-two.vercel.app](https://hotel-bookin-two.vercel.app)

## Features

- **Search** — Searchable destination dropdown, date pickers, guest selector
- **Results** — Filter & sort hotels by price/rating, responsive card grid
- **Booking** — Hotel detail page with price summary and booking confirmation
- **AI Concierge** — Chat with a local RAG engine that answers hotel questions (no API keys needed)
- **REST API** — 5 endpoints for searching, filtering, stats, and chat

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.6 | React framework (App Router) |
| React | 19.2.3 | UI library |
| TypeScript | 5.9.2 | Type safety |
| Tailwind CSS | v4 | Utility-first styling |
| Turborepo | 2.8.17 | Monorepo build system |
| pnpm | 9.0.0 | Package manager |

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Open the app
# http://localhost:3001
```

## Project Structure

```
hotel-bookin/
├── apps/
│   ├── web/           ← Main Next.js app
│   └── docs/          ← Documentation site
├── packages/
│   ├── types/         ← Shared TypeScript interfaces (@repo/types)
│   ├── ui/            ← Shared React components (@repo/ui)
│   ├── typescript-config/
│   └── eslint-config/
├── Dockerfile         ← Multi-stage Docker build
├── deploy.sh          ← GCP Cloud Run deploy script
├── vercel.json        ← Vercel deployment config
└── turbo.json         ← Turborepo pipeline config
```

## Screens

| Route | Screen | Description |
|-------|--------|-------------|
| `/` | Search | Destination dropdown, dates, guests |
| `/results` | Results | Hotel cards with sort by price/rating |
| `/hotel/[id]` | Booking | Hotel details, price summary, booking form |
| `/chat` | AI Concierge | Chat interface for hotel questions |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/hotels` | Search & filter hotels (pagination, sorting) |
| GET | `/api/hotels/[id]` | Hotel detail + similar hotels |
| GET | `/api/hotels/featured` | Top rated, best deals, luxury picks |
| GET | `/api/hotels/stats` | Aggregate stats (counts, averages, breakdown) |
| POST | `/api/chat` | Send message to AI concierge |

## Deployment

### Vercel (Recommended)

Push to GitHub and import on [vercel.com](https://vercel.com). The `vercel.json` handles monorepo routing automatically.

### Docker

```bash
docker build -t hotel-booking .
docker run -p 3000:8080 hotel-booking
```

### Google Cloud Run

```bash
chmod +x deploy.sh
./deploy.sh
```

## Build

```bash
# Build all apps
pnpm run build

# Build only the web app
pnpm run build --filter=web
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo link
```

Without global `turbo`:

```sh
npx turbo link
yarn exec turbo link
pnpm exec turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.dev/docs/reference/configuration)
- [CLI Usage](https://turborepo.dev/docs/reference/command-line-reference)

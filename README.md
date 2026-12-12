# RJ Portfolio Website

A personal portfolio website built on a minimal, production-ready Next.js foundation.

## Technology stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- ESLint
- npm

## Prerequisites

- Node.js 20.9 or newer
- npm 11 or a compatible npm release

## Setup and development

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Dot portrait prototype

The intro is enabled by default in development. Set `RJ_DOT_PORTRAIT_INTRO=0` in `.env.local` to turn it off. Production builds leave it off by default. To preview an enabled production build locally in PowerShell, run:

```powershell
$env:RJ_DOT_PORTRAIT_INTRO = "1"
npm run build
npm start
```

The flag is evaluated at build time for static pages. The intro runs once per tab session and uses the portrait at `public/images/profile/profile-dots.webp`.

## The Signal

Open [http://localhost:3000/updates](http://localhost:3000/updates) after starting the development server. The dashboard reads [OpenAI News RSS](https://openai.com/news/rss.xml), [Claude Code releases](https://api.github.com/repos/anthropics/claude-code/releases?per_page=12), [Next.js releases](https://api.github.com/repos/vercel/next.js/releases?per_page=100), and [n8n Blog RSS](https://blog.n8n.io/rss/). Source definitions and article allowlists are in `lib/signal/feeds.ts`.

The Next.js Data Cache stores each source's normalized results for six hours. Revalidation is request-driven. A visit after the interval can serve the previous snapshot and start a refresh in the background. A failed refresh keeps the previous successful snapshot when it is available. A cold source failure leaves the other publishers visible, and the page shows an unavailable state when none has data. A lightly visited site may refresh later than six hours, and GitHub's public API has rate limits.

The dashboard keeps up to 12 recent articles per source. It uses published dates, excludes draft and prerelease GitHub entries, and limits excerpts to short attributed text. The featured story favors an announcement among the four newest matching signals. The remaining stories stay in chronological order.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

Run the production server after a successful build with `npm start`.

GitHub hosting and Vercel deployment are planned but are not configured yet.

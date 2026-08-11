# Kiln

A browser-based, AI-assisted code playground. Spin up a real Node.js environment in your browser, write code in a full Monaco editor with AI inline completions, and chat with an AI assistant about your project — no local setup, no Docker, no server-side code execution.

## Features

- **In-browser dev environment** — [WebContainers](https://webcontainer.io) boot a real Node.js runtime, install dependencies, and run a live dev server, all inside a browser tab.
- **Six starter templates** — React, Next.js, Express, Vue, Hono, and Angular, ready to fork into a new playground.
- **Monaco editor** with a full file explorer (create, rename, delete files and folders) and an integrated terminal (xterm.js).
- **AI inline code completion** — Tab-to-accept suggestions as you type, powered by Groq.
- **AI chat assistant** — ask questions, request reviews, fixes, or optimizations for your code from a side panel.
- **Google & GitHub OAuth** sign-in, with per-user playgrounds, starring, and a dashboard to manage projects.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router, Turbopack) |
| Language | TypeScript, React 19 |
| Database | MongoDB via [Prisma](https://www.prisma.io) |
| Auth | [NextAuth v5](https://authjs.dev) (Google & GitHub providers) |
| In-browser runtime | [WebContainers](https://webcontainer.io) |
| Editor | [Monaco](https://microsoft.github.io/monaco-editor) via `@monaco-editor/react` |
| AI | [Groq](https://groq.com) (OpenAI-compatible chat completions) |
| UI | Tailwind CSS v4, shadcn/ui (Radix primitives) |

## Getting started

### Prerequisites

- Node.js 18+
- A MongoDB database (e.g. [MongoDB Atlas](https://www.mongodb.com/atlas))
- OAuth apps for [Google](https://console.cloud.google.com/apis/credentials) and [GitHub](https://github.com/settings/developers)
- A [Groq API key](https://console.groq.com/keys)

### Setup

```bash
git clone https://github.com/Keshavsspppp/codeeditor.git
cd codeeditor
npm install
```

Create a `.env` file in the project root:

```bash
# MongoDB connection string
DATABASE_URL=

# NextAuth secret — generate with `npx auth secret`
AUTH_SECRET=

# GitHub OAuth app credentials
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

# Google OAuth app credentials
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

# Groq API key
GROQ_API_KEY=

# Optional — defaults to llama-3.3-70b-versatile
GROQ_MODEL=
```

Generate the Prisma client and start the dev server:

```bash
npx prisma generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> WebContainers require cross-origin isolation (`COEP`/`COOP` headers), which are already configured in `next.config.ts` — no extra setup needed, but note this means the app can't load cross-origin resources that lack a matching CORP header.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Project structure

```
app/                    # Next.js App Router pages and API routes
modules/
  auth/                 # Sign-in UI, session actions
  dashboard/             # Project list, sidebar, project actions
  playground/            # Editor, file explorer, AI suggestion hooks
  webcontainers/          # WebContainer boot/terminal/preview
  ai-chat/                # AI chat side panel
prisma/                  # Prisma schema (MongoDB)
vibecode-starters/        # Starter templates (react-ts, nextjs-new, express-simple, vue, hono-nodejs-starter, angular)
```

## License

No license specified — all rights reserved by the repository owner.

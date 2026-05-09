# AI Task Manager

Mobile-first full-stack task manager built with Next.js App Router, Tailwind CSS, OpenAI task parsing, Supabase-ready auth/database helpers, and framer-motion swipe gestures.

## Core Folder Structure

```txt
app/
  api/
    ai/
      parse-task/
        route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  tasks/
    TaskCard.tsx
    TaskDashboard.tsx
  voice/
    VoiceInput.tsx
lib/
  supabase/
    client.ts
    server.ts
  utils.ts
```

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

Only `NEXT_PUBLIC_*` values are exposed to the browser. Keep `OPENAI_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` server-side in Vercel project environment variables.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

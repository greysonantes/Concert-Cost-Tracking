# Concert Cost Tracker

A simple web app to log concerts you attend, track what you spent, rate how fun each show was, and see charts that summarize your concert habits.

Built with Next.js, Tailwind CSS, daisyUI, Recharts, and Supabase.

## What you need

- [Node.js](https://nodejs.org/) (version 18 or newer)
- A free [Supabase](https://supabase.com/) account and project

## Setup (plain English)

### 1. Install packages

Open a terminal in this folder and run:

```bash
npm install
```

### 2. Add your Supabase keys

1. Copy `.env.local.example` to a new file named `.env.local`.
2. Open the [Supabase Dashboard](https://supabase.com/dashboard) and open your project (for example **ConcertCosts** or **Concerts Class 7**).
3. Go to **Connect** or **Settings → API Keys**.
4. Copy the **Project URL** into `NEXT_PUBLIC_SUPABASE_URL`.
5. Copy the **publishable** key (or the older **anon public** key) into `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

**Important:** Use only the public/publishable key in this file. Never put a **service role** or **secret** key in the frontend app.

Example `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_publishable_or_anon_key_here
```

### 3. Start the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**If you change `.env.local`, stop the dev server (Ctrl+C) and run `npm run dev` again** so the app picks up the new values.

### 4. Email sign-up (if login fails after sign-up)

Some Supabase projects require you to confirm your email before you can log in. If that happens:

- Check your inbox for a confirmation link, **or**
- In Supabase: **Authentication → Providers → Email** → turn off **Confirm email** while testing locally.

### "Failed to fetch" in the browser console

This usually means the app cannot reach Supabase. Try these steps:

1. Check `.env.local` has `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
2. In Supabase → **Settings → API Keys**, use the **anon public** key (if problems continue, try that instead of the publishable key).
3. **Stop** and restart `npm run dev` after any `.env.local` change.
4. Temporarily disable ad blockers for `localhost` (they can block `*.supabase.co`).
5. Make sure your Supabase project is **not paused** in the dashboard.
6. If you ever set test values in your terminal or Windows user environment (for example `https://example.supabase.co`), remove them — they override `.env.local`. In PowerShell:

```powershell
Remove-Item Env:NEXT_PUBLIC_SUPABASE_URL -ErrorAction SilentlyContinue
Remove-Item Env:NEXT_PUBLIC_SUPABASE_ANON_KEY -ErrorAction SilentlyContinue
```

Then restart `npm run dev`. This project’s `next.config.ts` prefers `.env.local` for Supabase keys when the dev server starts.

## How to test the app

1. Open the site and **create an account** or **log in**.
2. Click **Add Concert** and fill in a show (costs and fun rating).
3. Click **Save concert** — you should see a success message.
4. Open **My Concerts** — your concert should appear with total cost, cost per hour, and Fun Points per $100.
5. Open **Dashboard** — stat cards and charts should update.
6. Open **Concert Costs Over Time** — monthly spending chart and breakdown should appear.
7. Use the **Theme** dropdown to change the look of the app.
8. (Optional) Sign in with a second account in a private/incognito window — you should only see your own concerts.

## Features in this version

- Sign up, log in, log out
- Add concerts with detailed costs and a 1–10 fun rating
- My Concerts list with calculated metrics
- Dashboard with stats and charts
- Concert Costs Over Time — monthly bar chart plus prior-year pie chart (e.g. 2025)
- Add Concert — festival vs not a festival, and genre (Country, Rap, Rock, Other)
- daisyUI theme selector
- Row Level Security so each user only sees their own data

**Not included yet:** editing or deleting concerts.

## Scripts

| Command        | What it does              |
|----------------|---------------------------|
| `npm run dev`  | Run locally for development |
| `npm run build`| Build for production      |
| `npm run start`| Run production build      |
| `npm run seed:concerts -- you@email.com` | Insert sample concerts (needs `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`) |

## Database

The `concerts` table and security rules are created in Supabase. A copy of the SQL lives in `supabase/migrations/001_create_concerts.sql`.

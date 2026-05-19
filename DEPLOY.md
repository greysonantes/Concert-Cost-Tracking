# Deploy to Vercel (fix login + 404)

## Why the live site looked wrong

Vercel was serving an **older copy** of the app from GitHub (different themes, missing features). Your computer has the newest code; you must **push** so Vercel rebuilds.

After a successful deploy, the login page footer says:  
**"Production build includes festival charts and top navigation tabs."**

## 1. Push latest code (GitHub Desktop)

1. Open GitHub Desktop → this repository.
2. You should see changed files. If not, check **Repository → Show in Explorer** points at this project folder.
3. Summary: `Fix production auth and deploy config`
4. **Commit to main**
5. **Push origin**

Wait for Vercel **Deployments** → new row → **Ready** (green).

## 2. Vercel environment variables

**Settings → Environment Variables** (Production):

| Name | Value |
|------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://vtiokwkkcmibfcslprls.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your **anon public** key from Supabase |

Then **Redeploy** the latest deployment.

## 3. Supabase URL configuration (required for login)

Supabase Dashboard → **Authentication** → **URL configuration**

- **Site URL:** `https://concert-cost-tracking.vercel.app`
- **Redirect URLs** (add both):
  - `https://concert-cost-tracking.vercel.app/**`
  - `http://localhost:3000/**`

Save.

## 4. Open the correct URL

Use only:

**https://concert-cost-tracking.vercel.app**

Do **not** use long preview links like `…-greyson-antes-projects.vercel.app` (those are team-only and often 404).

In Vercel: **Settings → Domains** → open the **Production** domain.

## 5. Log in on production

- Use the **same email/password** as local, **or** create a new account on the production site.
- Local and production share the **same Supabase database** if env keys match.
- If sign-up requires email confirmation, check your inbox or disable **Confirm email** in Supabase while testing.

## 6. Still 404 on production domain?

1. **Deployments** → latest **Ready** → **Visit** (not an old failed deploy).
2. **Settings → Build and Deployment** → **Output Directory** must be **empty**.
3. **Settings → General** → confirm the connected GitHub repo is `Concert-Cost-Tracking` and branch is **main**.

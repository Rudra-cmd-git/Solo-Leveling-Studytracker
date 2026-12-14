# Supabase Site URL fix — Hunter System

## The problem (confirmed 2026-12-14)

After Google login (and in every email confirmation link), Supabase redirects to
its configured "Site URL". That setting points at a dead address, so the phone
shows Vercel's "deployment not found" page.

```
❌ Site URL now:  https://solo-leveling-studytracker-rudramakwana550-7666.vercel.app  (404, dead)
✅ Real site:     https://solo-leveling-studytracker.vercel.app                       (200, live)
```

Google sign-in itself is fine — the failure is only this redirect setting.

## The fix (2 minutes, in the Supabase dashboard)

1. Open https://supabase.com/dashboard → project `oefivucandmtchwdvelk`
2. Left sidebar: **Authentication → URL Configuration**
3. Set **Site URL** to:
   `https://solo-leveling-studytracker.vercel.app`
4. Under **Redirect URLs**, make sure these four exist (add any that are missing):
   - `https://solo-leveling-studytracker.vercel.app/**`
   - `https://solo-leveling-studytracker.vercel.app/auth/callback`
   - `http://localhost:3000/auth/callback`
   - `http://10.190.140.73:3000/auth/callback`  (dev testing from a phone; update if the Wi-Fi IP changes)
5. Save.

No redeploy needed — Supabase picks it up immediately.

## How to verify after saving

Ask the agent to re-run these checks, or eyeball them:

- `https://oefivucandmtchwdvelk.supabase.co/auth/v1/callback?code=x`
  → its redirect Location must now start with
  `https://solo-leveling-studytracker.vercel.app`
- Then on the phone: live site → Continue with Google → should land inside the app.

## Context

- Live site (share this): https://solo-leveling-studytracker.vercel.app
- Dev on same Wi-Fi: http://10.190.140.73:3000 (set in `.env.local` as
  `NEXT_PUBLIC_SITE_URL`; change both places if the Wi-Fi IP changes)
- Vercel env has `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` set.

# Deployment fix — 14 Dec 2026

## Problem
- Phone showed "deployment not found": user was opening dead per-deployment Vercel URLs.
- Google login redirected to a dead deployment (Supabase Site URL mis-set + NEXT_PUBLIC_SITE_URL missing on Vercel).

## Permanent URL
https://solo-leveling-studytracker.vercel.app

## What was changed
- Added NEXT_PUBLIC_SITE_URL=https://solo-leveling-studytracker.vercel.app to Vercel env (Production only; Preview intentionally left unset so preview builds use their own deployment URL).
- Redeployed with `vercel --prod`. Verified /, /login, /auth/callback all return 200 on the live domain.

## User's manual step (Supabase dashboard)
Authentication → URL Configuration:
- Site URL: https://solo-leveling-studytracker.vercel.app
- Redirect URLs include: https://solo-leveling-studytracker.vercel.app/auth/callback
- Remove old localhost / dead deployment URLs.

## Notes
- .env.local NEXT_PUBLIC_SITE_URL=http://10.190.140.73:3000 is LAN dev-only; do not copy it to Vercel.
- Auth redirect builder: src/app/actions/auth.ts siteOrigin() — env var wins, falls back to x-forwarded-host.

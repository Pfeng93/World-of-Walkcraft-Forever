# World of Walkcraft Forever

A classic fantasy step-counter RPG built with React, TypeScript, Vite and Supabase.

## Setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Run `npm run dev`.

## Notes

The Supabase backend is provisioned separately. Never put a Supabase service-role key in the browser. The race/class seed data and XP table should be verified against current WoW Forever sources before public release.

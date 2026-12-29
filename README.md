# AutoMix Marketplace

A two-sided music marketplace where independent artists (sellers) upload tracks and listeners (buyers) discover, stream, purchase, and enjoy seamless AutoMix transitions.

## Features (MVP)

- Browse independent tracks with BPM and genre info
- Seller upload form with rights declaration
- Track detail page with AutoMix-ready player placeholder
- Dark, premium UI

## Tech Stack

- Next.js 14 + React + TypeScript
- Tailwind CSS
- Ready to integrate your existing Automix engine (`deepdharia/Automix`) for real beat-aligned mixing

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Next steps to production

1. Connect Supabase for auth, database, and file storage
2. Integrate Razorpay for split payments (India)
3. Port the Smart Automix planner and engine from the Automix repo
4. Add real audio analysis on upload
5. Deploy to Vercel

This is a working foundation. Expand the data layer, payments, and full AutoMix integration next.

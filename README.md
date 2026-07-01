# PK Carlift — Frontline Passengers

Premium corporate website for daily staff transportation and car lift services across Dubai & Sharjah.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion**
- **React Hook Form + Zod**
- **Resend** (email delivery)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_FROM_EMAIL` | Verified sender email (e.g. `PK Carlift <noreply@pkcarlift.ae>`) |
| `NEXT_PUBLIC_SITE_URL` | Production site URL for SEO |

## Contact Form Email Setup (Resend)

1. Create an account at [resend.com](https://resend.com)
2. Add and verify your domain (or use `onboarding@resend.dev` for testing)
3. Generate an API key and add it to `.env.local`
4. Form submissions are sent to:
   - ahsankhalid199494@gmail.com
   - usama.rm7@gmail.com

## Pages

- `/` — Homepage (11 sections)
- `/about` — Company story & values
- `/services` — Service offerings
- `/routes` — Service areas & route map
- `/fleet` — Toyota Coaster fleet showcase
- `/contact` — Contact form + details

## Production Build

```bash
npm run build
npm start
```

## Logo

Replace `public/logo/pk-carlift-logo.svg` with your official logo file. The SVG was generated from your uploaded brand assets.

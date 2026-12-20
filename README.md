# Arun Kumar Yadav - V3 3-Room Portfolio

Single Next.js 15 + Tailwind v4 repository serving all three portfolio rooms via subdomain routing (and path routing on localhost / preview deployments):

- `product.iamarunkyadav.com` -> `/product` (Product Archival Light)
- `visual.iamarunkyadav.com` -> `/visual` (Visual Cinema Dark)
- `lab.iamarunkyadav.com` -> `/lab` (Lab Drafting Graphite)

## Live Google Sheets CMS
Wired to **Design Projects Dashboard** (`1tlbtgSP_bTU21MvZs44UNCoRMtbI8oN4BH0UuChv2Os`) with **60-second ISR caching** (`next: { revalidate: 60 }`), NDA employer sanitization, and a verified local fallback snapshot (`src/data/fallback-cms.json`).

Tabs read (read-only API key):
- `CMS: Product` (`B6:N50`)
- `CMS: Visual` (`B6:N50`)
- `CMS: Lab` (`B6:N50`)

## Local Run
```bash
cp .env.example .env.local
# Paste your read-only GOOGLE_SHEETS_API_KEY into .env.local
npm install
npm run dev
```

Open `http://localhost:3000/product`, `/visual`, and `/lab`.

## Deploy to Vercel
```bash
npm run typecheck
npm run build
npx vercel --prod
```

In **Vercel > Project Settings > Environment Variables**, add:
- `GOOGLE_SHEETS_API_KEY` (same key as `.env.local`)
- `GOOGLE_SHEET_ID` (`1tlbtgSP_bTU21MvZs44UNCoRMtbI8oN4BH0UuChv2Os`)

Then attach all 3 custom subdomains in **Vercel > Domains**:
- `product.iamarunkyadav.com`
- `visual.iamarunkyadav.com`
- `lab.iamarunkyadav.com`

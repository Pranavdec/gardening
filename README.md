# The GardenR — Frontend

Marketing site for **The GardenR** (Dr. Kasula), built with **Next.js 15** and styled to match the brand design spec. Ready to deploy on **Vercel**.

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- TypeScript

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this repo to GitHub.
2. Sign in at [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variable (when Railway backend is ready):

   | Name | Value |
   |------|--------|
   | `NEXT_PUBLIC_MEDUSA_BACKEND_URL` | `https://your-backend.up.railway.app` |

5. Click **Deploy**.

6. Connect **gardenr.in**: Project → **Settings** → **Domains** → add `gardenr.in` and update DNS at your registrar.

## Page sections

| Section | Description |
|---------|-------------|
| Navbar | Transparent → deep green on scroll; mobile menu |
| Hero | Split layout, CTAs, subtle leaf animation |
| Pillars | PLAN / PLANT / NURTURE + Dr. Kasula bio |
| Services | 9-card grid with modal on click |
| Trust | 4 badges + Kasula's Trust stamp |
| Gallery | Auto-scrolling carousel (pauses on hover) |
| Contact | Form, details, social links, footer |

## Contact form

Without a backend URL, submissions show a success message and suggest WhatsApp. When `NEXT_PUBLIC_MEDUSA_BACKEND_URL` is set, the form POSTs to `{URL}/store/contact` (configure your Medusa/Railway API accordingly).

## Replace placeholder content

- Swap Unsplash gallery/hero images with real project photos (DigitalOcean Spaces URLs work once configured in `next.config.ts`).
- Update social links in `src/components/Contact.tsx`.
- Add a real WhatsApp QR image in the contact section.

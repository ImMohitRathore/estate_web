# ESTATE STARS – Website

Official website of **ESTATE STARS**, a RERA-registered real estate consultancy & advisory firm in Pune & Mumbai.

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Enquiries:** Supabase (Postgres database + login for the admin page)
- **Hosting:** any static host. Cloudflare Pages is recommended (free, commercial use allowed)

## Project structure

```
app/
  layout.tsx            Fonts, SEO title/description, global CSS
  page.tsx              Home page
  site.css              Full design system: glass, animations, mobile rules
  admin/                /admin page: login and enquiries table (CSV export, status)
components/
  EstateStarsPage.tsx   All page behaviour and content lists (properties, prices, services, reviews…)
  sections/             One file per section: Hero, LookingFor, Properties, AboutUs, RentOrBuy,
                        Expertise, Brands, Owners, WhyChooseUs, Developers, Reviews, Contact, Footer
lib/
  supabase.ts           Supabase client
  enquiries.ts          Form validation and saving
public/media/           All images, logos and videos
supabase/schema.sql     Database table and security rules
```

### Where to change things

| Change | File |
| --- | --- |
| Property prices and categories (Verified properties) | `components/EstateStarsPage.tsx` → `_cats()` |
| "Looking for" words and images | `EstateStarsPage.tsx` → `_lf()` |
| Expertise services (title, text, image, points) | `EstateStarsPage.tsx` → `_gal()` |
| Why-choose-us principles | `EstateStarsPage.tsx` → `_why()` |
| Customer reviews | `EstateStarsPage.tsx` → `_extra()` → `revSlides` |
| Text, links, phone numbers, address of one section | `components/sections/<Section>.tsx` |
| Colours, animations, mobile layout | `app/site.css` |
| Images and videos | `public/media/` (keep the same file name, or update the path) |

## Run locally

```bash
npm install
cp .env.example .env.local   # then add your Supabase keys
npm run dev                  # open http://localhost:3000
```

`npm run build` creates the production site in `out/`.

## 1. Supabase setup (free): enquiries database and admin login

1. Sign up at https://supabase.com and click **New project**. Choose region **Mumbai (ap-south-1)**.
2. Open **SQL Editor → New query**. Paste all of `supabase/schema.sql` and click **Run**.
3. Open **Authentication → Users → Add user → Create new user**. Enter the admin email and a strong password, and tick *Auto confirm*.
4. In **Authentication → Sign In / Providers → Email**, turn **off** "Allow new users to sign up". Only the users you add can then log in to /admin.
5. Open **Project Settings → API** and copy the **Project URL** and the **anon public** key. These are used in step 2.

Security: website visitors can only *add* an enquiry. Only logged-in admins can read or update enquiries (row level security in `schema.sql`).

## 2. Deploy on Cloudflare Pages (free)

1. Push this repo to GitHub.
2. Go to https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git** and pick this repo.
3. Build settings:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NODE_VERSION=22`
4. Click **Save and Deploy**. Every push to `main` now redeploys automatically.

(Vercel or Netlify also work with the same settings. Note that Vercel's free plan is for non-commercial use.)

## 3. Connect the domain estatestars.in

1. Buy `estatestars.in` from any registrar (GoDaddy, Hostinger, Namecheap…).
2. In Cloudflare Pages → your project → **Custom domains → Set up a domain**, enter `estatestars.in` and then `www.estatestars.in`.
3. Follow Cloudflare's steps. The easiest route is to add the domain to Cloudflare (free plan) and change the **nameservers** at your registrar to the two Cloudflare nameservers shown. HTTPS is set up automatically.

## Admin

Open `https://estatestars.in/admin/` and sign in with the user created in Supabase step 3. You can:

- see every enquiry, with the newest first
- filter by form type (Enquiry, Owner rent-out, Owner sell) or by status
- search
- mark each enquiry *new / contacted / closed*
- download everything as CSV for Excel

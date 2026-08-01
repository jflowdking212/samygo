# Sammy-Go Multi-Purpose Investment — Website

A fast, static-first rebuild of the Sammy-Go Multi-Purpose Investment Nig.
Ltd website, replacing the old Laravel/Botble template. Built with
Next.js 14 (App Router) and Tailwind CSS, with a single serverless API
route to send contact form messages by email — no database required.

## Pages

- `/` — Home
- `/services` — Services (all 7 service lines)
- `/about` — About, FAQ, and the team
- `/contact` — Contact form + office address + map

The old Blog section has been removed, as requested.

## Requirements

- Node.js 18.18 or newer
- An SMTP provider for the contact form (Resend, SendGrid, Zoho Mail,
  Gmail with an App Password, or your host's own SMTP relay)

## 1. Install

```bash
npm install
```

## 2. Configure the contact form

Copy the example environment file and fill in your SMTP details:

```bash
cp .env.example .env.local
```

Open `.env.local` and set:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — your SMTP provider's
  credentials
- `CONTACT_TO_EMAIL` — the inbox that should receive new messages
  (`contact@sammygomultipurpose.com`)
- `CONTACT_FROM_EMAIL` — the "from" address on outgoing notifications

**Recommended provider:** [Resend](https://resend.com) has a generous free
tier and the simplest setup for a low-traffic site like this:

1. Create a Resend account and verify your sending domain
   (`sammygomultipurpose.com`), or start with their shared test domain.
2. Create an API key.
3. Use:
   ```
   SMTP_HOST=smtp.resend.com
   SMTP_PORT=587
   SMTP_USER=resend
   SMTP_PASS=your-resend-api-key
   ```

Any other standard SMTP provider works the same way — just swap in its
host, port, username, and password.

## 3. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`. Submit the contact form to confirm you
receive the notification email.

## 4. Deploy (recommended: Vercel)

1. Push this project to a GitHub/GitLab repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. In the project's **Settings → Environment Variables**, add the same
   variables from `.env.local` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
   `SMTP_PASS`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
4. Deploy. Vercel will build and host the site, including the
   `/api/contact` route, automatically.
5. Point your domain (`sammygomultipurpose.com`) at the Vercel project
   under **Settings → Domains**, then update your DNS records at your
   registrar as instructed.

Any other Node.js-friendly host (Netlify, Render, your own VPS) works
too, as long as it can run the Next.js server (not a pure static export),
since the contact form needs its API route.

## Notes on content

- **Team photos**: the four team photos on the About page were cropped
  directly from screenshots of the live site's existing "Meet Our
  Dedicated Team" section, so they're the real photos already in use —
  nothing was replaced with stock imagery.
- **Office photo**: the building photo on the About page is the real
  office photo from the old site.
- **Everything else** (hero graphic, icons) is built with SVG/CSS rather
  than stock photography, both for load speed and to avoid unclear
  licensing on hotlinked images. Swap in real project/site photography
  any time by dropping files into `public/images/` and updating the
  relevant page.
- The old site's blog, newsletter signup, and testimonials were removed:
  the blog per your request, and the newsletter/testimonials because they
  were non-functional template filler with placeholder names, not real
  content.

## Project structure

```
app/
  layout.tsx          Root layout, fonts, metadata
  page.tsx             Home
  services/page.tsx    Services
  about/page.tsx        About
  contact/page.tsx      Contact
  api/contact/route.ts   Contact form email handler
  globals.css
components/            Header, Footer, forms, icons, etc.
lib/data.ts             Services, FAQ, and team content
public/images/          Real team + office photos
```

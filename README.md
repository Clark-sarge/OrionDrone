# Orion Aerial Media Website

Official website for **Orion Aerial Media** ([https://orionaerialmedia.com](https://orionaerialmedia.com)), providing FAA Part 107 certified drone photography, aerial videography, real estate property marketing, and construction progress documentation across Pennsylvania.

---

## Overview

This repository contains the source code for the Orion Aerial Media website. Originally prototyped on Replit as a full-stack application, the site has been migrated to a **static Single-Page Application (SPA)** hosted on **GitHub Pages** with a custom domain registered on **Namecheap**.

### Key Features
- **Service Showcases:** Dedicated pages for real-estate photography, construction progress documentation, and aerial visual documentation/inspection support, plus homepage package sections.
- **Interactive Portfolio:** Filterable gallery of aerial photography and video work (`attached_assets/`).
- **FAA Part 107 Credentialing:** Custom certified remote pilot badge and company overview.
- **Quote Request Form:** Serverless contact and quote submission powered by **Web3Forms** (`https://api.web3forms.com/submit`), delivering inquiries directly to email without requiring a backend server.
- **SEO & Analytics:** Configured with route-specific static metadata, Open Graph tags, Twitter Cards, JSON-LD structured data (`LocalBusiness` and `ProfessionalService`), `sitemap.xml`, `robots.txt`, and Google Tag (`gtag.js`) conversion tracking.

---

## Tech Stack

- **Frontend Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling & UI:** Tailwind CSS, shadcn/ui (Radix UI primitives), Lucide React icons
- **Routing:** Wouter
- **Form Handling:** Web3Forms API
- **CI/CD & Hosting:** GitHub Actions + GitHub Pages
- **Domain & DNS:** Namecheap (`orionaerialmedia.com`)

---

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow that builds & deploys to GitHub Pages
├── attached_assets/            # Aerial photography images, logos, and media assets
├── client/
│   ├── index.html              # HTML entry point, SEO metadata, JSON-LD, and Google Tag
│   ├── public/
│   │   ├── CNAME               # Custom domain configuration (orionaerialmedia.com)
│   │   ├── robots.txt          # Search engine crawler instructions
│   │   └── sitemap.xml         # XML sitemap for search engines
│   └── src/
│       ├── components/         # Page sections (Hero, Services, Portfolio, About, Contact, Footer, etc.)
│       ├── hooks/              # Custom React hooks
│       ├── lib/                # Utility helpers
│       ├── pages/              # Route pages
│       ├── App.tsx             # Root application component & router
│       └── main.tsx            # React DOM mount point
├── server/                     # Legacy Express dev server (used for local `npm run dev`)
├── shared/                     # Shared TypeScript schemas
├── package.json                # Dependencies and scripts
├── tailwind.config.ts          # Tailwind CSS theme and color configuration
└── vite.config.ts              # Vite build configuration (outputs static site to dist/public)
```

---

## Hosting, DNS & SSL Architecture

### 1. GitHub Pages Deployment
The site is hosted on **GitHub Pages** and deployed automatically via **GitHub Actions** (`.github/workflows/deploy.yml`):
1. Every push to the `main` branch (or manual trigger via the **Actions** tab) starts the `Deploy to GitHub Pages` workflow.
2. The workflow installs dependencies with `npm ci` and builds the static frontend via `npx vite build` into `dist/public`.
3. The local Vite build plugin emits a real `index.html` for each public service/legal route, plus a `404.html` fallback for unknown SPA paths. The workflow also copies `dist/public/index.html` to `dist/public/404.html` for client-side routing.
4. Because `client/public/CNAME` is included in the public directory, Vite automatically copies `CNAME` (`orionaerialmedia.com`) into `dist/public/CNAME` on every build so the custom domain is preserved across deployments.
5. `actions/deploy-pages@v4` publishes the build artifact to GitHub Pages.

### 2. Namecheap DNS Configuration
The domain **`orionaerialmedia.com`** is managed in **Namecheap** (`Advanced DNS`) using the following records pointing to GitHub Pages:

| Type | Host | Value | Purpose |
| :--- | :--- | :--- | :--- |
| `A` Record | `@` | `185.199.108.153` | Points root domain (`orionaerialmedia.com`) to GitHub Pages |
| `A` Record | `@` | `185.199.109.153` | Points root domain (`orionaerialmedia.com`) to GitHub Pages |
| `A` Record | `@` | `185.199.110.153` | Points root domain (`orionaerialmedia.com`) to GitHub Pages |
| `A` Record | `@` | `185.199.111.153` | Points root domain (`orionaerialmedia.com`) to GitHub Pages |
| `CNAME` Record | `www` | `clark-sarge.github.io.` | Redirects `www.orionaerialmedia.com` to the primary domain |

### 3. HTTPS & SSL Certificate
- **SSL Provider:** Let's Encrypt (automatically provisioned and renewed by GitHub Pages).
- **Enforce HTTPS:** Enabled in **Settings $\rightarrow$ Pages**, automatically redirecting all `http://` and `www.` traffic to `https://orionaerialmedia.com/`.

---

## Maintenance Guide

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the local development server:**
   ```bash
   npm run dev
   ```

3. **Test a production static build locally:**
   ```bash
   npx vite build
   ```
   The compiled static files will be generated in `dist/public/`.

### Making Updates to the Website

- **Updating Portfolio Photos:**
  1. Add new images to `attached_assets/`.
  2. Import and reference them in `client/src/components/Portfolio.tsx` (or `Hero.tsx` / `Services.tsx`).
- **Updating Services, Pricing, or About Info:**
  - Edit package scope and starting prices in `client/src/data/packages.ts`.
  - Edit the reusable service-page content in `client/src/data/servicePages.ts`.
  - Edit `client/src/components/About.tsx` for business and credential information.
- **Updating the Quote Request Form:**
  - Edit `client/src/components/Contact.tsx`. Form submissions are sent via POST to `https://api.web3forms.com/submit` using the `WEB3FORMS_ACCESS_KEY` constant.
- **Updating SEO Metadata or Google Ads Tracking:**
  - Edit `client/index.html`.

### Deploying Changes

To publish changes to the live website, commit and push to the `main` branch:

```bash
git add .
git commit -m "Describe your update"
git push origin main
```

Once pushed:
1. Go to the **[Actions](https://github.com/Clark-sarge/OrionDrone/actions)** tab on GitHub to monitor the `Deploy to GitHub Pages` workflow (~1 minute).
2. Once the workflow completes with a green checkmark, your changes are live at [https://orionaerialmedia.com](https://orionaerialmedia.com).

### Troubleshooting Custom Domain / HTTPS
- **Do not delete `client/public/CNAME`**, as it ensures the custom domain remains attached on every deployment.
- If DNS records on Namecheap are ever modified and HTTPS shows a certificate error, go to **[Settings $\rightarrow$ Pages](https://github.com/Clark-sarge/OrionDrone/settings/pages)**, remove and re-save `orionaerialmedia.com` under **Custom domain** after DNS propagates, and ensure **Enforce HTTPS** is checked.

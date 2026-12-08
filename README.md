# St Leonards Mobile Repairs website

Astro + Tailwind CSS v4 static site. No database, no CMS, no server.

## Run locally
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # outputs ./dist

## Edit content
- Business details, hours, services, "why us" points: `src/data/site.ts`
- Colours and fonts: `src/styles/global.css` (`@theme` block; primary is #1659D5)
- Blog posts: add Markdown files to `src/content/blog/` (set `draft: false` to publish)
- Search for `TODO` to find placeholders (email, social links, warranty terms, About copy, geo coordinates)

## Contact form
Create a free key at https://web3forms.com using the store's email, then set `PUBLIC_WEB3FORMS_KEY`
(in `.env` locally, and in Cloudflare under Settings > Variables and Secrets).

## Deploy on Cloudflare Pages
1. Push this repo to a company-owned GitHub organisation.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: Astro. Build command `npm run build`, output directory `dist`.
4. Environment variables: `NODE_VERSION=22`, `PUBLIC_WEB3FORMS_KEY=...`.
5. Add the custom domain once ready. Before switching DNS, check Google Search Console for old URLs
   and add 301 redirects (a `public/_redirects` file) for any that changed.

## After launch
Create/verify the Google Business Profile, submit `/sitemap-index.xml` in Search Console, and add real
store photos, genuine St Leonards customer reviews, and original blog content.

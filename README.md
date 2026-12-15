# Mupha Interior Design Limited: Website

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide React.
Fonts (Fraunces + Manrope) are self-hosted, so there are no external font requests.

## 1. Install and run

```bash
npm install
cp .env.example .env.local   # then fill in the values (see section 2)
npm run dev                  # http://localhost:3000
```

Quality checks: `npm run typecheck`, `npm run lint`, `npm run build`, `npm start`.

## 2. Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live domain, no trailing slash. Drives canonical URLs, sitemap, robots, Open Graph and JSON-LD. **Set it before building**, because it is baked in at build time. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email shown on the site. **Leave empty until the client confirms it**: the supplied materials contain `umarmupha6@gmail.com` and `info@muphainterior.com`. While empty, email links are hidden everywhere (site and JSON-LD). |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) (form delivery). |
| `ENQUIRY_TO_EMAIL` | Inbox that receives enquiries (comma-separate for several). |
| `ENQUIRY_FROM_EMAIL` | Verified sender, e.g. `Mupha Website <enquiries@yourdomain.com>`. |

### Enquiry form setup
1. Create a Resend account, add and verify the sending domain (DNS records).
2. Create an API key and set the three variables above.
3. Submit the form on `/contact` and `/get-a-quote` to confirm delivery.

Until these are set the form validates normally, but the server replies with an honest error (HTTP 503) and offers WhatsApp/phone as fallback. It never shows a fake success. The API route is `app/api/enquiry/route.ts` (validation, honeypot, basic throttle). For heavier spam protection, add Cloudflare Turnstile or an Upstash rate limit.

## 3. Deploy

**Vercel (recommended):** import the repo, add the environment variables, deploy. Add the domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
Other Node hosts: `npm run build && npm start` (Node 18.18+). The site is not a static export because the form needs the API route.

After launch: submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console, and claim/verify a Google Business Profile with the same name, phone and Abuja location.

## 4. Updating content

- **Business details, nav, process, "why choose":** `lib/data/site.ts`
- **Services (copy, SEO titles, images):** `lib/data/services.ts`
- **Projects:** `lib/data/projects.ts`
- **Image dimensions:** `lib/data/images.ts`

**Add a project photo**
1. Put the file in `public/images/<ceilings|feature-walls|tv-walls|work-in-progress|concepts>/`.
2. Add an entry to `lib/data/images.ts` (`src`, `w`, `h` in pixels).
3. Add an entry to `lib/data/projects.ts` with a real title, a description of what is visible, alt text, and a **status**.

**Status controls honesty on the site:** `completed`, `in-progress`, or `concept`. Concept images (keys starting `c-`) are labelled "Design concept" everywhere and are excluded from the sitemap. When the client confirms a photo is a real finished project, change its status to `completed` and rename its key without the `c-` prefix (in both files). If a project name or location is known, add it to its title/description.

## 5. SEO notes

Per-page titles, descriptions, canonicals, Open Graph/Twitter, `LocalBusiness` + `Organization` + `WebSite` JSON-LD, `Service` and `BreadcrumbList` schema, `sitemap.xml`, `robots.txt`. No street address is published because none was supplied. Add one to `lib/utils/seo.ts` (`address.streetAddress`) once confirmed. No rankings are guaranteed.

## 6. Structure

```
app/            routes, API, sitemap/robots, metadata
components/     layout/ sections/ ui/ forms/ projects/
lib/data/       site, services, projects, images
lib/utils/      seo, validation
public/images/  logo/ ceilings/ feature-walls/ tv-walls/ work-in-progress/ concepts/ brand/
```

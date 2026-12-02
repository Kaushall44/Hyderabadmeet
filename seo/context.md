# SEO context

Updated: 2026-12-02

- Site: https://hyderabadmeet.vercel.app (source: `src/data/site.ts`; also confirmed as the live sitemap origin).
- Product: an adults-only Hyderabad profile directory and city guide with profile pages, neighbourhood guides, service information, pricing information, and enquiry routes (source: `src/app/page.tsx`, `src/data/site.ts`, `src/app/services/page.tsx`).
- Main conversion: phone, WhatsApp, or email enquiry (source: `src/app/contact/page.tsx`, `src/components/contact-strip.tsx`).
- Primary search intent: branded discovery plus local directory discovery. The brand phrase “Hyderabad Meet” is ambiguous in web search and competes with unrelated meetup/event usage; this is an inference from the search results reviewed on 2026-12-02.
- Known setup: live `robots.txt` and `sitemap.xml` returned HTTP 200 on 2026-12-02. `robots.txt` allows crawling. A deliberately nonexistent URL returned 404. The live sitemap lists the homepage, six public section pages, profile pages, and neighbourhood pages.
- Search Console: owner reports adding the site yesterday at 12:57 AM. No connected Search Console data source is available in this session, so indexing state, impressions, clicks, and positions are unverified.
- Keyword volumes, difficulty, backlink counts, competitors, and conversions: unknown; no connected provider data was available. Do not infer numeric metrics.
- Workspace note: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sitemap.ts`, and `SEO-AUDIT.md` already had uncommitted edits when this audit began. Those edits were preserved.

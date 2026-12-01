# Hyderabad Meet technical SEO audit

## Implemented

- Unique route metadata and canonical URLs for the home, profile index, each profile, location index, each location, services, pricing, contact, and about pages. Titles and descriptions are derived from route data where possible.
- Server-rendered App Router pages, static params for profile/location/legal routes, one-hop redirects from legacy `.html` routes, and a redirect from the old gallery URL to `/profiles`.
- Generated `sitemap.xml` from the current public page lists and a `robots.txt` route that points to it. Legal pages are `noindex` and excluded from the sitemap.
- Organization, WebSite, WebPage, BreadcrumbList, and a visible-content-matched Service JSON-LD graph. No fake address, opening hours, reviews, or product offers are asserted.
- Open Graph and Twitter metadata plus generated share-card images, a custom SVG favicon, and a web manifest.
- Responsive Next.js image delivery for Unsplash images with alt text, lazy loading below the fold, hero/detail image preloading, AVIF/WebP output, stable image containers, and an optimizer cache TTL. The original site image files were not available locally; portrait sources remain external Unsplash assets.
- No externally loaded fonts; the design uses local system font stacks. Core page content and navigation remain server-rendered; the optional Analytics component is isolated and loads only with a valid GA4 ID.
- The production origin defaults to `https://hyderabadmeet.vercel.app` and can be overridden with `NEXT_PUBLIC_SITE_URL`; canonicals, robots, sitemap, Open Graph and structured data all use this value.

## Structured data intentionally not added

- `LocalBusiness`: no public street address or staffed storefront is supplied.
- `Product` / `Offer`: the directory lists indicative enquiry tiers rather than individually purchasable products with fixed terms.
- `Article`: there is no editorial article collection.
- `FAQPage`: the questions remain visible and useful to visitors, but Google generally limits FAQ rich results to well-known authoritative government and health sites. See the Google Search Central FAQ update.

## Account-dependent setup

- No `.env.local` or measurement credentials were present. Copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_GA_ID` for GA4, and set `GOOGLE_SITE_VERIFICATION` for Search Console HTML-tag verification.
- After deployment, verify the production domain in Search Console, submit `/sitemap.xml`, inspect representative profile/location URLs, then review indexing, rich-result, and Core Web Vitals reports.
- Set `NEXT_PUBLIC_SITE_URL=https://hyderabadmeet.vercel.app` in Vercel Production environment variables, then redeploy so generated metadata and crawl files use the production origin.

## Validation

- `npm run build` completed successfully. TypeScript passed, all 46 static pages/routes prerendered, and the sitemap and robots routes were generated.
- During the build, the generated social-card components were updated to satisfy the image renderer's layout requirements; both Open Graph and Twitter image routes now prerender.
- The production URL is not deployed from this workspace, so a live crawl, external link check, Lighthouse/PageSpeed measurement, and Google's Rich Results Test still need to be run against the deployed domain.

## Audit limitations

The source routes, metadata, internal route links, sitemap entries, redirects, and content records were reviewed, and the production build passed. Core Web Vitals have code-level improvements but no measured field or lab score yet. No organic ranking outcome is guaranteed.

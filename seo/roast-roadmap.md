# SEO Roast Roadmap: Hyderabad Meet (2026-12-02)

Verdict: Nothing in the live crawl files is blocking Google; the site is too new for a one-day ranking verdict, and its brand phrase is easy to confuse with unrelated meetup results.

| # | Tier | Issue | Revenue impact | Fix | Owner | Status |
|---|---|---|---|---|---|---|
| 1 | REVENUE | Search Console was added less than a day ago; actual index status is unknown | The homepage may not yet be eligible to bring in branded enquiries | Inspect the homepage URL and read the exact indexing state/reason in GSC | Owner | Next |
| 2 | REVENUE | “Hyderabad Meet” has unrelated meetup/event meanings in search results | Searchers may not associate the phrase with this directory | Keep the site name consistent; consider brand-first homepage title and build legitimate external brand references | Owner | Next |
| 3 | COMPOUNDING | No GSC query/position data or backlink data is connected here | Work cannot yet be prioritized by impressions or authority gap | Connect GSC and review query/page data after it accumulates; assess backlinks with a data source | Owner | Data unavailable |
| 4 | COMPOUNDING | Production uses a Vercel subdomain | The host itself identifies the deployment platform, while the brand has no independent domain identity | Consider a memorable custom domain and migrate carefully if the business is ready | Owner | Optional |

## Verified live checks

- `https://hyderabadmeet.vercel.app/robots.txt`: HTTP 200; allows all user agents and names the sitemap.
- `https://hyderabadmeet.vercel.app/sitemap.xml`: HTTP 200; lists the public homepage, section, profile, and neighbourhood URLs.
- A deliberately nonexistent path returned HTTP 404, so unknown paths are not catch-all homepage soft-404s.
- Search Console indexing state and live page canonicals were not verified in this pass.

## Fluff (ignore until data arrives)

- Sitemap `priority` values appear in the current live XML. Google ignores this field for ranking; no fix is needed for the reported problem.

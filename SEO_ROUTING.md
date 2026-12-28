# Public SEO and SPA routes

The production build runs Vite and then `scripts/seo-build.mjs`, which
generates route-specific HTML for URLs in `src/seo.js`. The workspace
shares its existing React bundle and has a static noindex shell.

Vercel's `vercel.json` rewrites only the literal public pages and known
workspace routes in `src/App.jsx`. It intentionally does not rewrite
arbitrary URLs. Unknown URLs without a matching file or API function get
Vercel's HTTP 404 response with the built `404.html` page.
`trailingSlash: false` normalizes otherwise equivalent page URLs.
Authentication recovery and referral URLs use the homepage; Stripe
returns use `/premium`; Smart Messages links use query parameters on
`/smart-messages`. Their paths remain in the allowlist. The exact existing
API and static-file URLs are not changed.

When adding a React route, decide whether it is public/indexable or
workspace-only, update the appropriate metadata and rewrite, update the
sitemap only for public URLs, and run:

```sh
npm run build
node scripts/test-seo.mjs
```

The test confirms that all literal routes from the current React entry
point appear in the hosting allowlist, validates generated metadata and
asserts that unknown/API/static paths do not match a SPA rewrite. It
does not emulate the Vercel edge. On a preview deployment, verify real
HTTP statuses, query and trailing-slash handling, static assets, account
callback behavior, and the unchanged Google verification file before
promoting the deployment. Example:

```sh
curl -I "$PREVIEW_URL/features"
curl -I "$PREVIEW_URL/features/"
curl -I "$PREVIEW_URL/app"
curl -I "$PREVIEW_URL/premium?checkout=cancelled"
curl -I "$PREVIEW_URL/seo-check-nonexistent-20261228"
curl -I "$PREVIEW_URL/google69b85c451b4ab7e3.html"
```

Do not test live payment creation, account recovery, or write APIs using
real user data without permission. noindex is not a security or access
control mechanism.

Vercel routing reference:
https://vercel.com/docs/routing/custom-404-pages
https://vercel.com/docs/project-configuration/vercel-json

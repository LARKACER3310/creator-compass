# Creator Compass V2 — Content Radar

Research-first creator workspace, no AI API required. Original V1 Idea Studio, Discover, board and calendar are retained. The first page is now Content Radar. Built-in food library adapted from the original BuhayKaya project; estimates are illustrative and not verified market prices or tested cooking times.

## Run
Node 22 recommended. `npm run dev` serves the site plus the local discovery API on localhost:3000. `npm test` runs automated tests; `npm run build` copies the browser files into `dist/`. No external npm dependencies. API requests go through the included server-side `/api/discover` function (do not deploy only `dist` without the function).

## Vercel
Framework Other, root ./, build `npm run build`, output `dist`. Import whole project, including `api/discover.js`. The function is intentional; browser JavaScript is kept under `site/` to avoid backend detection. Configure env vars in Vercel settings and redeploy. No credential required for Google Trends RSS or Wikimedia search. These services can rate limit or fail; status is shown. For local secrets, run `node --env-file=.env scripts/dev.mjs` (Node 22), or set PowerShell `$env:YOUTUBE_API_KEY='your-key'` before `npm run dev`. Never commit `.env` or paste keys in client code.

## Sources and setup
- Google Trends: country-wide Trending Now RSS (`https://trends.google.com/trending/rss?geo=PH`). Not niche-specific or proof of social media virality.
- YouTube: enable YouTube Data API v3 in Google Cloud, create API key restricted to that API, set `YOUTUBE_API_KEY`. Search recent matching videos by viewCount, then retrieve view counts. The results are not YouTube's global trend chart. See https://developers.google.com/youtube/data/reference/rest/v3/search/list . Quotas apply. Public deployments should add authentication/rate limiting and review YouTube API policies; demo has short-lived cache, not a durable abuse prevention system.
- Facebook: optional, configure `META_GRAPH_VERSION`, `FACEBOOK_ACCESS_TOKEN`, `FACEBOOK_PAGE_IDS` (up to 3 numeric page IDs). Requires appropriate Meta permissions and approved access. Pulls posts from configured Pages only; not platform-wide trends. https://developers.facebook.com/docs/graph-api/reference/page/feed/
- Instagram: optional `INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_USER_ID`, same graph version. Requires a professional account with approved hashtag permissions under Instagram API with Facebook Login. Retrieves top media for one fixed hashtag per niche; no claim of universal trending reels. https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/hashtag-search
- Wikibooks: online recipe search and structured extraction when ingredients/instructions exist; original link and CC BY-SA attribution shown. No fabricated measurements, serving sizes, or durations. Local recipes do support adjustable portions and estimated minutes.
- Wikipedia and Wikivoyage: online background and place research. TikTok and unconfigured social platforms: external search shortcuts only.

## Privacy and limits
Local board and creator profile remain in browser storage. Search topic, niche, country and period are sent to discovery services; remote sources receive their relevant search queries. Source posts are not copied into a new video, only used as inspiration with original links. Do not publish private details, copy footage without permission, or rely on source posts as verified facts. Before a public production launch, add privacy/terms pages, appropriate provider policy compliance, authentication/rate limits and verify real credentials. No automatic publishing or scraping protected feeds. Live API calls depend on connectivity, credentials and upstream availability.

## V3 — topic accuracy and discovery diagnostics
- Search for `desserts` (or `dessert recipes`) to see eight new dessert recipes only, with local serving/cost estimates. Unknown topics return no unrelated dishes. The country selector controls online research, not local Philippine peso estimates.
- Quick food-topic buttons run discovery directly. The cookbook uses the Cookbook namespace and the dessert recipe category for broad dessert queries. Content Radar checks actual pages for both ingredients and instructions before listing them. Source metadata is displayed if present; timings/servings from published recipes are not invented. The general research library remains a page search.
- Google News topic coverage is a separate keyless RSS source; this is an undocumented public feed and can fail or change. Its links redirect to publishers; it is not a social trend feed. Google Trends remains country-wide.
- Run `npm run dev` rather than VS Code Live Server or opening `site/index.html` directly. Open `http://localhost:3000/api/discover?health=1` to check the API route (no keys exposed). On Vercel, test `/api/discover?health=1` on the deployed domain; if it fails, verify root directory and that `api/discover.js` is committed. A successful health response does not guarantee upstream connectivity. The UI now displays HTTP/response errors.
- If you see setup required, configure the relevant credentials as described above. No AI integration. For public deployment, quota abuse controls and provider policy review are still required.
- Validation: 13 automated tests pass; local HTTP health and discovery routes returned JSON, upstream RSS fetches failed in this environment. Browser navigation blocked by environment policy; no end-to-end browser or live Vercel verification.

## V4 topic isolation
- Country-wide Google Trends results are filtered against the selected topic. Zero matching trends is not a failure. Other source results also use conservative keyword matching, which can miss relevant posts.
- A trend no longer replaces the active food query. Research recipe links open separately. Editing the search invalidates outstanding results; submit or choose a quick topic to refresh.
- Dessert discovery uses the Wikimedia categorymembers endpoint and includes a small set of known reference pages if online retrieval fails. Reference-only cards never claim extracted ingredients or steps. Live retrieval is still subject to source availability.
- YouTube, Facebook, and Instagram require the same server credentials as V3. No credentials or paid AI are bundled. News is coverage, not social popularity.
- Local tests: npm test; npm run build. Test health at /api/discover?health=1 (version 4). Deploy complete project, including api/ and site/.

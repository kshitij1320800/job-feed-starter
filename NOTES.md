# NOTES

**What broke:** `normalize_city` compared the raw city string against lowercase dict keys, so mixed-case input like "Bangalore" never matched. `min_years` took the *last* number in the experience string instead of the smallest, so "0-2 yrs" was scored as 2 and wrongly excluded. `dedupe` compared company/title/city case-sensitively, so "DATA ANALYST" and "Data Analyst" counted as two posts.

**What I changed:** lowercased the lookup key in `normalize_city`; switched `min_years` to `min()` over the found numbers; lowercased and stripped the dedupe key fields. No test files touched.

**Track:** Frontend. Built `docs/index.html` (mobile-first, no framework) that fetches `jobs.json`, re-implements the fixed `feed.py` logic in `app.js` line-for-line so the shown feed matches the Python output (checked: both produce the same 173 fresher posts), then applies a city dropdown and a role search box.

**What I threw away / couldn't do:** I did not build the backend `search()`/`/jobs` endpoint (chose frontend track only, per the brief). I could not actually push to GitHub or deploy to Vercel/Netlify/Pages from this sandbox — no internet access here — so the repo below is ready-to-push but not yet live; see the included deploy steps.

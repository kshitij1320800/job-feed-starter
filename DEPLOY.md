# Push + deploy (2 minutes)

This sandbox has no internet access, so I couldn't push or deploy for you. Everything is ready — just run:

```bash
cd job-feed-starter
git init
git add .
git commit -m "Fix feed bugs, add frontend fresher feed"
git branch -M main
git remote add origin https://github.com/<your-username>/job-feed-starter.git
git push -u origin main
```

Then turn on GitHub Pages:
1. On GitHub, open the repo → **Settings → Pages**.
2. Under "Build and deployment", set **Source: Deploy from a branch**, **Branch: main**, **Folder: /docs**.
3. Save. Your live URL will be `https://<your-username>.github.io/job-feed-starter/` within a minute or two.

(Netlify/Vercel also work: just point either at this repo with publish directory `docs/`, no build command needed.)

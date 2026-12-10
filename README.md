# Keshav Tech Ai: free resource site (Next.js)

- `/` redirects to https://keshavbansal.in
- `/r/<slug>` = one page per reel (link that goes in the DM)
- `/resources` = searchable list
- `/keywords.json` = keyword → URL map for the DM tool

Add / update resources: edit `../freebies/resources/*.json` (or a `freebie` block in a reel script), then

    npm run sync
    git add -A && git commit -m "new resource" && git push

Vercel deploys every push automatically.

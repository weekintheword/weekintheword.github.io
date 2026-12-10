# The Week in the Word — Website

The static website for **The Week in the Word** podcast, built for GitHub Pages at
**weekintheword.com**. Plain HTML/CSS with a sprinkle of vanilla JS — **no build step**.
Push the folder contents to a repo, enable Pages, and it is live.

## Structure

```
index.html          Home — welcome, Listen buttons, next-episode note, Substack callout
episodes.html       Episode show notes (Ep 0 + Ep 1; add new episodes per the
                    instructions in the HTML comment at the top of the episode list)
join.html           Join the Plan — the three joining methods the episodes point to
start-here.html     Fallen Behind? Start Here — reset guide (YouVersion Catch Me Up,
                    the publisher's route, print)
about.html          Show story, hosts (with AI-host disclosure), full disclaimer set,
                    Scripture translation credits
assets/css/style.css
assets/js/config.js ★ THE config block — every launch-day URL lives here, only here ★
assets/js/site.js   Wires config.js into the Listen buttons and footer links
assets/img/         F3 Week Ring assets (disc, mark, favicons) — from the locked
                    brand set in ../files/branding/
CNAME               weekintheword.com (already set — do not rename this file)
.nojekyll           Tells GitHub Pages to serve the files as-is
```

Brand: F3 "The Week Ring" (locked 2026-12-07) — Warm Ink `#2A2320`, Warm Cream
`#FAF7F0`, Persimmon `#E4572E`. Sans for UI; serif reserved for Scripture quotes.

## ★ The one config block ★

**`assets/js/config.js`** holds every URL that changes at launch. A Listen button whose
URL is `""` renders automatically as a dashed "Available at launch" button; paste the
real URL in and the same button goes live on every page. Nothing else needs editing.

## Placeholder URLs to fill at launch

All in `assets/js/config.js`:

| Key | Status | Fill in with |
|---|---|---|
| `listen.apple` | `""` — placeholder | Apple Podcasts show URL, after Apple approves the feed |
| `listen.spotify` | `""` — placeholder | Spotify show URL, after Spotify ingestion |
| `listen.amazon` | `""` — placeholder | Amazon Music show URL, after Amazon ingestion |
| `listen.youtube` | ✅ set | `https://www.youtube.com/@WeekInTheWord` (channel already live) |
| `substack` | placeholder | `https://weekintheword.substack.com` — update if the publication's address differs or a custom domain is connected |
| `rss` | ✅ set | `https://feeds.buzzsprout.com/2670555.rss` — returns 404 until Episode 0 publishes on Buzzsprout; that is expected, not a bug |
| `social.*` | ✅ set | YouTube / Instagram / Threads / Facebook — all live |

## Publish instructions

Prerequisites (Bill's steps): register **weekintheword.com**, and create the GitHub
organization + repository for the show.

1. **Create the repo** under the show's GitHub organization (e.g. `weekintheword-site`
   or the org's `<org>.github.io` repo) and push this folder's contents to the default
   branch, with `index.html` at the repo root.
2. **Enable Pages:** repo → Settings → Pages → "Build and deployment" → Source:
   *Deploy from a branch* → branch: default, folder: `/ (root)` → Save.
3. **Custom domain:** Settings → Pages → Custom domain: `weekintheword.com` → Save.
   (The `CNAME` file in the repo already contains `weekintheword.com`; the settings
   page and the file must agree.)
4. **DNS at the registrar** for `weekintheword.com`:
   - Apex (`@`) — four A records:
     `185.199.108.153` · `185.199.109.153` · `185.199.110.153` · `185.199.111.153`
   - Apex AAAA records (optional, for IPv6):
     `2606:50c0:8000::153` · `2606:50c0:8001::153` · `2606:50c0:8002::153` · `2606:50c0:8003::153`
   - `www` — one CNAME record pointing to `<org>.github.io` (the org's Pages host,
     **not** the repo name).
   - Remove any parked/default A or CNAME records the registrar pre-created for the apex.
5. **HTTPS:** once DNS propagates (minutes to a few hours), GitHub issues a certificate
   automatically; then tick **Enforce HTTPS** in Settings → Pages.
6. **Verify:** load `https://weekintheword.com`, click every nav item and footer link,
   and confirm the Week Ring favicon appears.

## Launch-day checklist

- [ ] Domain `weekintheword.com` registered
- [ ] GitHub org + repo created; site pushed; Pages enabled from the root of the default branch
- [ ] Custom domain set in Pages settings; DNS A records (apex) + CNAME (`www`) in place
- [ ] "Enforce HTTPS" ticked once the certificate issues; site loads at `https://weekintheword.com`
- [ ] Substack publication created; its URL confirmed against `substack` in `config.js`; RSS sync pointed at `https://feeds.buzzsprout.com/2670555.rss`
- [ ] Episode 0 published on Buzzsprout (feed stops 404ing)
- [ ] Feed submitted to Apple Podcasts, Spotify, and Amazon Music
- [ ] As each directory approves the show, paste its URL into `config.js`
      (`listen.apple` / `listen.spotify` / `listen.amazon`) and push — the Listen buttons go live site-wide
- [ ] Re-check the home page Listen section and the footer Subscribe links after the config push
- [ ] Add each new episode to `episodes.html` at publish time (copy the episode block; newest first)
      and publish the same notes on Substack

## Notes

- The site never reproduces the reading plan itself. The only scripture reference
  published for a week is the book and chapters of that week's arc passage, per the
  show's standing rule (tightened 2026-12-10); the plan itself is always pointed to
  Tyndale and its licensed sites/apps.
- Episode descriptions, guides, and disclaimers on this site mirror the canonical
  documents in `../files/` — when those change, update the matching page here.
- Do not rename `CNAME` or delete `.nojekyll`.

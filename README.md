# xfdportal
One portal. Infinite possibilities. The official central hub for XenoFinalDawn (XFD).

`google1dbb749f98320359.html` verifies the site in Google Search Console.
Nothing links to it, but don't delete it: removing it unverifies the site.

## Social-content article updates — the creator, November 6, 2026

Check Facebook, YouTube and TikTok against existing articles before adding content. Only add missing published content. When a long video and a Short are related, include BOTH in the SAME article, with playable embeds and original-platform links where supported. Cross-posts belong with that article too. Separate articles are for unrelated content, not automatically for different lengths or platforms. Examples: Judy Winslow Short + Tahiti documentary; AHS finale Short + AHS finale review. Keep old article URLs redirecting to the combined article when consolidating.

This rule applies to ALL surfaces: homepage feed, featured carousel, portal lists and archives, site-wide search, article pages, sitemap and future imports. Register related video URLs in the owning article’s `relatedVideos` list; retain its embedded players. `content-links.js` maps original URLs and companion embeds to that article. The importer must recognize the same companions and URL aliases so they cannot reappear as separate articles. Redirect retired article URLs; exclude them from listings and sitemap.

## One post, many platforms: "Available on" icons — the creator, November 28, 2026
Updates the rule above: embed only ONE player (the article's main `videoUrl`). Put every other platform link and companion Short in `relatedVideos` (or `tiktokUrl`, `facebookUrl`, `instagramUrl`, `threadsUrl`). `scripts/build_article_pages.py` (`platform_row`) shows them as an "Available on" row of platform icons under the player whenever there are two or more links. Don't add extra embeds or a "Related social posts" list to the body. New GTA pieces also get a line in the pinned Start Here article (`tech-gta-6-launch-week-everything-xfd-covered`).

## Merch cards in articles
Add `"merch": "physical-culture"` to an article in `articles.json` to show the XFD Physical Culture card just before its "Your turn" section. `scripts/build_article_pages.py` (the `MERCH` table) writes the card's text and shop button; `merch-promo.js` adds live product photos, one per design, from the matching Fourthwall collection. Use it only on articles that relate to the line (physical vs digital games and game ownership). To add another merch line, add an entry to `MERCH` with its Fourthwall collection handle.

## Short links (easy to say in videos)
`/storage` opens the "Is a Hard Drive Enough for GTA 6?" guide (`storage/index.html`). `/metal` opens the Metal Sonic Sonic 4 blueprint article (`metal/index.html`). Tracking tags like `?utm_source=tiktok` are kept.
- These pages are `noindex` and stay out of the sitemap.
- They only forward to our own article. Never point a short link straight at Amazon: Amazon policy (v)(w) bans redirecting or cloaked links.

## Pinning an article on the homepage
Add `"pinned": true` to an article in `articles.json`. It stays first in the homepage feed (and in its category filter) with a "📌 Pinned" label. Remove the line to unpin. Currently pinned: GTA 6 Launch Week (Start Here).

## Adding a new video to an older article
Set `videoUrl`, change `type` to `video`, and add `"videoDate": "YYYY-MM-DD"` (the day the video came out). The homepage then treats it as new from that day; the article keeps its original `date`.

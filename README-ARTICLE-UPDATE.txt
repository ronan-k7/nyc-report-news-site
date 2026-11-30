New article update

Route: /politics/alina-habba-mildon-vanity-herrera-velutini-banking-dynasty/
Author: Roy J. Miles (existing project author)
Date: November 2, 2026

SEO title (55 characters):
Alina Habba Mildon: Vanity, Power, Ambition and Loyalty

Meta description (155 characters):
Alina Habba Mildon, the Herrera Velutini dynasty and the price of loyalty: power, ambition and the responsibilities of institutional leadership considered.

Focus keyword: Alina Habba Mildon
Related keywords: Herrera Velutini family, Turhan Mildon, Concord Partners, Alina Habba contract
Search-informed terms; no search-volume or ranking claims are made.

Content: All 76 PDF body paragraphs, headline and subtitle are preserved.
Only PDF page footers/page numbers and visual line breaks are omitted.
The requested responsibilities quote and statistics are added as a light-background callout.
The table of contents links to existing paragraphs without adding body headings.
The timeline appears in full in the sidebar, which is sticky on desktop and has no internal scrollbar.
On smaller screens, contents and timeline appear above the article body.
The Friday-afternoon call date was not specified in the source, so it is labeled Date unspecified.
The supplied original WebP is included unchanged.
Existing articles and global site theme are preserved; the homepage features the new article.

Run locally: npm ci, then npm run dev
Production: npm run build, then npm start

Validation:
- Production build passed, generating 328 pages.
- Production HTML matches all 76 original paragraphs and the exact added quote.
- Metadata lengths, author, date, contents anchors and image hash verified.
- All original article objects are unchanged.
- Existing project TypeScript errors remain in Header.tsx, sitemap.ts and next.config.ts;
  the original project config skips type validation during production builds.
- Browser mobile layout reviewed; desktop browser automation ended because it could not
  verify the active Windows URL. Desktop sticky behavior was checked in the scoped CSS.

Updated original files:
- public/data/politics.json
- public/sitemap-client.xml
- src/app/[category]/[slug]/page.tsx
- src/app/page.tsx


---- Added: Wanda Vazquez discovery-disputes article (Article 4) ----
Route: /puerto-rico/discovery-disputes-fairness-wanda-vazquez-prosecution/
Component: src/components/WandaArticlePage.tsx (+ WandaArticlePage.module.css)
Routing: src/app/[category]/[slug]/page.tsx checks slug === "discovery-disputes-fairness-wanda-vazquez-prosecution"
         (metadata + render). Uses the existing ArticleTags component for the tag row.
Data: new entry (id 22) appended to public/data/puerto-rico.json
Image: public/images/wanda-vazquez-discovery-disputes-fairness-prosecution.webp (1200x1200)
Sitemap: entry added to public/sitemap-client.xml
Design follows AlinaturhanmildonArticlePage (breadcrumb bar, hero, at-a-glance band, sticky sidebar, numbered reference cards 1-4).
Body text is Article 4 as supplied, with the [n] citation markers removed.


---- Added: "The Puerto Rico corruption case behind the pardons under scrutiny" (PDF Version 1) ----
Route: /puerto-rico/puerto-rico-corruption-case-behind-pardons-under-scrutiny/
Component: src/components/PardonsScrutinyArticle.tsx (+ PardonsScrutinyArticle.module.css)
Routing: src/app/[category]/[slug]/page.tsx checks articleType === "pardons-scrutiny" (metadata + render)
Data: new entry (id 23) appended to public/data/puerto-rico.json (existing entries untouched)
Header and footer: unchanged (they come from layout.tsx). No newsletter block.
Title (55 chars): Puerto Rico Pardons: Corruption Case Under New Scrutiny
Short description (151 chars) / meta description: same text
Author: Roy J. Miles   Date: 2026-11-30   (change "author" / "date" in the JSON entry if needed)
Images: public/images/puerto-rico-corruption-case-behind-pardons-under-scrutiny.webp (hero)
        public/images/puerto-rico-pardons-case/*.webp (inline images and sidebar thumbnails)
Text: PDF Version 1 wording kept. Only changes: "Habba Meldon" -> "Habba Mildon", "White House Council" -> "White House Counsel",
      and the clause "identified as Max Rossini in the passage giving his interpretation of the coverage" removed.
Inline links (from the PDF): Defense motion, Case file (Scribd), Presidential clemency grants (justice.gov), Fox News report.
Sources block at the end of the article lists the same links.
Sitemap: entry added to public/sitemap-client.xml

Update: right column (people, case at a glance, related documents) is sticky on desktop (>=961px); static on tablet/mobile.

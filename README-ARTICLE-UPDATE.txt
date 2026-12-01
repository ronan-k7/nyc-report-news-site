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


---- Replaced: Puerto Rico pardons article -> Lawfare Article 01 (Lawfare__Rossini.pdf) ----
The previous article (puerto-rico-corruption-case-behind-pardons-under-scrutiny) was removed and replaced in the same JSON slot (id 23).
Route: /politics/lawfare-argument-herrera-velutini-case-never-about-justice/
Component: src/components/PardonsScrutinyArticle.tsx (+ .module.css), unchanged layout; articleType "pardons-scrutiny"
Component additions: optional "ledeMore" paragraphs; inline markup [[link:id|text]] (linked text) and [[hl:text]] (bold, site accent #af262e)
Title (53 chars): Herrera Velutini Case: The Lawfare Argument, Examined
Short description / meta description (148 chars): The defense says the Herrera Velutini, Vazquez and Rossini prosecution was political. A closer look at the chronology, the plea and the two pardons.
Headline: It Was Never About Justice, but About Politics: The Lawfare Argument in the Herrera Velutini Case
Author: Roy J. Miles   Date: 2026-12-01
Text: PDF Article 01 body kept; only change: second "White House Council" -> "White House Counsel".
Formatting from the PDF: bold accent-colored sentence (FBI opened investigation ten days after the endorsement); inline links on
"stated in a motion" (defense motion), "A White House source told Fox News" (Fox News) and "Trump granted pardons on January 15, 2026" (justice.gov).
Images (public/images/):
  herrera-velutini-rossini-vazquez-lawfare-case.webp (hero; the old hero renamed)
  fbi-investigation-puerto-rico.webp, puerto-rico-federal-court-proceedings.webp, justice-department-herrera-velutini-case.webp (new uploads)
  trump-herrera-velutini-presidential-pardons.webp (old presidential-pardons-2026.webp renamed)
  alina-habba-contract-pardon-controversy.webp (old alina-habba-contract.webp renamed)
Removed unused old images: puerto-rico-pardons-case/puerto-rico-capitol.webp, bancredito-financial-regulation.webp
Sidebar people photos still come from public/images/puerto-rico-pardons-case/.
Sitemap: old URL replaced by the new one.

Category change: the Lawfare article now lives in the Politics category.
- Entry removed from public/data/puerto-rico.json and appended to public/data/politics.json (index 43, category "politics", no id field like other politics entries).
- Route, canonical URL, Open Graph section, JSON-LD articleSection, category pill and sitemap now follow the category (src/components/PardonsScrutinyArticle.tsx, src/app/[category]/[slug]/page.tsx, public/sitemap-client.xml).
- Home page main article now reads politicsData[43] instead of puertoricoData[21] (src/app/page.tsx).

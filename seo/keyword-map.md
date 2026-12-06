# divorceu.ae SEO notes

Read this before recommending or changing anything. Append each pass at the bottom.
GSC exports and full reports live outside the repo in `clauded/gsc-tool/exports` and `clauded/gsc-tool/reports` (never save them here).

## Intent owners (do not create competing pages)

| Intent | Owner page |
|---|---|
| Divorce rate, statistics | /en/divorce-rate-uae/, /ar/نسبة-الطلاق-في-الامارات/ |
| Court fees, total cost | /en/divorce-cost-uae/ |
| Lawyer fee ranges | /en/divorce-lawyer-fees-uae/ |
| Consultation fee, free consultation | /en/divorce-lawyer-consultation-fee-uae/, /ar/استشارة-محامي-طلاق/ |
| Divorce lawyer Dubai | /en/divorce-lawyer-dubai/, /ar/محامي-طلاق-دبي/ |
| Personal Status Court / family court Dubai | /en/family-court-dubai/ |
| Family court Abu Dhabi | /en/family-court-abu-dhabi/ |
| Family court Sharjah | /en/divorce-lawyer-sharjah/ |
| Alimony (general) / Abu Dhabi / temporary | /en/alimony-uae/, /en/alimony-abu-dhabi/, /en/temporary-alimony-uae/ |
| Indian expats (general) / Hindu law | /en/indian-national-divorce-uae/, /en/hindu-divorce-uae/ |
| Expat pillar | /en/divorce-for-expats-in-uae/ |

## Standing facts

- Deploy: Cloudflare Pages. `www.divorceu.ae` had no DNS record on 2026-12-06 (owner to fix in Cloudflare).
- Sitemap lastmod comes from `src/data/lastmod.json`, written by `scripts/gen-lastmod.mjs` from git history at build. Run `npm run build` before committing page edits so the JSON is current.
- The site is a referral service, not a law firm. There are no social profiles, so the Organization schema has no `sameAs`.
- Only about 10% of clicks have a visible query in GSC. Use page-level data for decisions.

## Pass log

### 2026-12-06 audit (report: gsc-tool/reports/divorceu-2026-12-06.md)

Findings
- 218 clicks in 28 days (Nov 6 to Dec 3) vs 255 before and 170 in September. No real drop: a demand spike on the Arabic rate page in the week of Oct 22 ended, and /ar/تنفيذ-حكم-النفقة-الامارات/ lost nearly all impressions on Nov 26 (cause unknown).
- 43 of 183 pages not indexed, 42 of them English. 35 of the 42 were edited after Google's last crawl (13 last crawled in June). 8 never crawled, including the five Oct 9 and Oct 12 pages.
- Indexed and not-indexed English pages do not differ on internal links, length or age. The gap is recrawling.
- Lawyer and consultation pages: 6 clicks, average position 34. Hypothesis: authority and trust, no backlink data.

Changed
- Sitemap: real per-page lastmod; root URL (a 301) removed.
- Titles shortened: divorce-cost-uae (also dropped "Lawyer Fees" and "DLD Property Transfer" from title and H1 so it stops drawing lawyer-fee queries), pakistani, hindu, remarriage (also H1), wife-rights, australian-expat.
- Body links added from divorce-cost, family-court-dubai, filipino, divorce-timeline, mahr, hindu and pakistani pages to: online-divorce, divorce-notice-format, divorce-financial-planning, child-travel-consent, divorce-before-consummation, prenuptial-agreement, divorce-lawyer-al-ain, family-court-abu-dhabi.
- Organization schema: contactPoint (the public WhatsApp line).

Open
- Owner: Request Indexing (October pages first, then non-muslim-divorce-uae, talaq-uae, whatsapp-divorce-uae, divorce-in-uae, then the 13 June-crawled pages); www DNS and redirect.
- Do not merge or cut not-indexed pages until Google has recrawled the current versions. First to review after that: difc-divorce-dubai, divorce-appeal-uae, mediated-divorce-uae, uae-divorce-recognised-uk, divorce-certificate-attestation-uae, divorce-pension-uae, talaq-uae (rejected in or near their current form).
- hindu-divorce-uae says court fees are "approximately AED 200 to 800"; the cost page gives Dubai AED 100 per application capped at AED 2,000. Not reconciled.
- Author title "UAE Expat & Legal Consultant" awaits owner confirmation.

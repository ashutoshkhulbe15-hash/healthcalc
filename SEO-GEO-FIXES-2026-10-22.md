# SEO/GEO fixes — October 22, 2026

Prepared locally from the owner's healthcalc-main (8).zip. Not deployed.

## Completed

- Replaced unsupported homepage evidence/validation claims, invented pregnancy target/on-track preview and fixed counts with descriptions of actual capabilities and labelled arithmetic. Counts now come from the resource directory.
- Added explicit calculator/guide/tracker/search/questionnaire types. Body-frame guidance is discoverable in the directory; withdrawn questionnaires and clinical scores remain withdrawn.
- Generated llms.txt from the same current directory, replacing stale feature promises. The build regenerates it automatically. This does not claim an AI-ranking benefit from llms.txt.
- Kept desktop dropdown anchors present before interaction, while preserving closed/open visual states and mobile navigation.
- Added thematic related-reading links to all 76 articles. All 90 sitemap destinations now have an incoming rendered link. The resulting graph does not prove ranking improvements.
- Added early tool/guidance and article jump links.
- Normalized 51 already-established exact update dates for schema/sitemap. The 25 month-only dates remain without an invented day; no article was re-dated to today.
- Added one Article object per article, using shared author/publisher identifiers, existing author information and honest update dates.
- Clarified three headings in the macro and matcha articles. Every non-heading byte in those two Markdown articles is unchanged. The other 74 articles are byte-identical to the supplied ZIP. FAQs, source links, disclaimers, useful body text and calculator methods remain intact.

## Validation

29 tests passed, plus type check, lint and production build. Checked all 90 routes, canonicals, social URLs, one H1, links and parseable schema. Existing calculator browser regressions passed. Twelve additional mobile/desktop checks passed for navigation state, directory filtering, capability labels, jump links and overflow. All 76 rendered article bodies match the reviewed baseline after reversing only the three recorded heading changes; all FAQ schemas remain identical. Sitemap retains exactly the original 90 URLs, with 51 verified update dates. No unexpected internal-link orphan remains.

## Scope deliberately retained

The two adult eGFR calculators remain on separate existing URLs, with their content and self-canonicals intact. Current Search Console query/page and backlink data is needed before choosing differentiation or a lossless consolidation. No article, source, calculator or historical redirect was deleted. No dependency version, medical formula or medical recommendation changed. Existing source review records retain their original scope; these SEO changes do not constitute a new clinical review.

Current GSC/Bing trends, field Core Web Vitals, a backlink inventory and a cross-platform AI citation baseline remain measurement work. There is no claimed penalty diagnosis, traffic uplift or guaranteed ranking result.

## Deployment

Use only the accompanying guarded apply-seo-geo-fixes.py against the verified existing ProHealthIt checkout. It checks branch, remote, commit, clean status and file hashes; creates a recovery copy; applies the explicit patch; runs checks; and performs a normal push. It never force-pushes, resets, removes project folders or changes global Git credentials. Push authentication uses command-local credential options; paste a current GitHub token at the terminal password prompt. Do not share a token in chat. If authentication fails after the commit, retry only that push; do not reapply the patch.

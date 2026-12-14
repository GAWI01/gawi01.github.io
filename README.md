# GAWI — technical portfolio

Personal technical portfolio at https://gawi.no for Gabriel Witzøe. Static, responsive HTML/CSS/JavaScript; no backend, trackers, external font dependencies or arcade. The previous implementation remains available in Git history.

## Development

Node.js 22+:
```sh
npm ci
npm test
npm run build
npm run preview
```

The build writes dist/. Relative links support the existing /gawi-test/ preview path and custom domain. Existing GitHub Pages workflow publishes main; the separate preview workflow supports claude/** branches when its existing token is configured.

## Content and evidence

- Projects: Real-Time Threat Detection (private bachelor research), SigDoctor, Fantasy Football AI, ATLAS (concluded quantitative research) and Bajazzo (private full-stack prototype).
- Lab: simplified offline telemetry classifier and historical forecast metric comparison.
- Documentation: pinned source references, not a new security audit or validation run.
- The site focuses on technical projects; CVs are not published.
- Original images for SigDoctor and FPL copied without modification; the bachelor project, ATLAS and Bajazzo have newly authored SVG diagrams based on reviewed evidence. The bachelor page separates Gabriel's documented Systems Coordinator role from five-person team results and does not claim a complete end-to-end pipeline. ATLAS: 66 tests passed and frozen-data notebook results reproduced byte-for-byte on 14 December 2026. Bajazzo: 462 tests passed under Europe/Oslo, six skipped; public routes captured, release blockers documented. Private source, personal details, internal infrastructure and commercial documents excluded.
- Private PDF reports are not published. Public content consists of reviewed case studies and public source links only.

No DNS, email, hosting or domain settings changed. No personal data collection by this site. Existing GitHub Pages deployment behavior is retained.

## Search and quality

Canonical URLs, Open Graph and Twitter metadata, sitemap.xml, robots.txt and a custom 404 are included. Preview builds are marked noindex and disallow crawling. Browser verification and Lighthouse are run separately in CI; scores are environment-dependent. GitHub Pages controls platform response headers; no custom header configuration is claimed.

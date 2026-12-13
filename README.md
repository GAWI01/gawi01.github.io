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
- Public CV: printable HTML without private contact details or clearance information.
- Original images for SigDoctor and FPL copied without modification; the bachelor project, ATLAS and Bajazzo have newly authored SVG diagrams based on reviewed evidence. The bachelor page separates Gabriel's documented Systems Coordinator role from five-person team results and does not claim a complete end-to-end pipeline. ATLAS archive tests rerun: 66 passed. No new backtest or Bajazzo test run. Private source, personal details, internal infrastructure and commercial documents excluded.
- Private PDF reports are intentionally not published by this change; review for personal information before adding public copies.

No DNS, email, hosting or domain settings changed. No personal data collection by this site. Existing GitHub Pages deployment behavior is retained.

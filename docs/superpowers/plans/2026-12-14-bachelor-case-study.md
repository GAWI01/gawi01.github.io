# Bachelor Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a prominent, privacy-safe, evidence-based bachelor project case study and correct the portfolio's existing project description.

**Architecture:** Extend the existing static HTML portfolio with one new case-study route and one self-contained SVG. Reuse current layout classes, relative links, build tooling, and tests; no new dependency or runtime behavior is required.

**Tech Stack:** Static HTML, CSS, SVG, JavaScript, Node.js test runner

**Spec:** `docs/superpowers/specs/2026-12-14-bachelor-case-study-design.md`

## Global Constraints

- The page is English and follows the existing visual and editorial patterns.
- Gabriel's documented Systems Coordinator role is separate from five-person team results.
- The full report, project description, other students' names, private source, internal infrastructure, credentials, hostnames, and operational access details remain unpublished.
- No production readiness, complete end-to-end streaming, measured performance, false-positive rate, completed Elastic Agent client integration, or completed SigmaHQ integration is claimed.
- The branch remains unmerged until the user explicitly instructs otherwise.

## Review Focus

- A reader could mistake the intended architecture for a completed end-to-end pipeline; labels must distinguish the intent from separate demonstrations.
- A reader could interpret Systems Coordinator as sole implementer; role copy must state its documented administrative scope and team context.
- The landing cards could overstate results through metrics; use project facts or status, not unmeasured performance.
- Internal details could leak through copied report screenshots or prose; use only a newly authored abstract diagram and safe summary.
- Relative navigation could break at the nested route; the existing link test and production build must cover it.

---

### Task 1: Publish and integrate the bachelor case study

**Files:**
- Create: `projects/bachelor-real-time-detection/index.html`
- Create: `assets/bachelor-detection-architecture.svg`
- Modify: `index.html`
- Modify: `projects/index.html`
- Modify: `docs/index.html`
- Modify: `cv/index.html`
- Modify: `assets/site.js`
- Modify: `README.md`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes: existing `pagehead`, `casegrid`, `flow`, `note`, `metrics`, `project`, and `visual` CSS classes; nested-page relative navigation conventions.
- Produces: public route `projects/bachelor-real-time-detection/`, discoverable from home, Projects, Documentation, and CV; legacy hash aliases `bachelor` and `bachelor-project`.

- [ ] **Step 1: Write the failing discoverability test**

Add a Node test named `bachelor case study is discoverable from portfolio surfaces`. Read `index.html`, `projects/index.html`, `docs/index.html`, and `cv/index.html`; assert that each contains a local link whose resolved route is `projects/bachelor-real-time-detection/`. Read the target `index.html` and assert that it contains `<main id="main"`.

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test`

Expected: FAIL in `bachelor case study is discoverable from portfolio surfaces` because the route/link does not exist yet; the three baseline tests remain passing.

- [ ] **Step 3: Implement the minimal public case study and integrations**

Create the case-study page and abstract SVG from the spec. Add the project first on the home and project indexes, add a Documentation entry, correct the public CV sentence, add the two legacy aliases, and update the README evidence inventory. Use no report screenshots or sensitive details.

- [ ] **Step 4: Run the full suite and verify GREEN**

Run: `npm test`

Expected: 4 tests, 4 passing, 0 failing.

- [ ] **Step 5: Build the static site**

Run: `npm run build`

Expected: 4 tests pass and output ends with `Built static GAWI portfolio in dist/`.

- [ ] **Step 6: Scan the public change for excluded details**

Run: `rg -n -i "Anders Aalborg|Einar Landaas|Intikhab Alam Khan|Simen Kvilesjø Johansen|192\\.168\\.|RustDesk|Ecloud|32GB RAM|90GB" projects/bachelor-real-time-detection/index.html assets/bachelor-detection-architecture.svg index.html projects/index.html docs/index.html cv/index.html README.md`

Expected: no output and exit status 1 (no matches).

- [ ] **Step 7: Review the rendered pages**

Run the local preview and inspect the new case study plus the updated home, project, documentation, and CV pages at desktop and mobile widths.

Expected: no clipped content, overlap, broken navigation, unreadable diagram text, or horizontal overflow.

- [ ] **Step 8: Commit**

```bash
git add README.md assets/bachelor-detection-architecture.svg assets/site.js cv/index.html docs/index.html index.html projects/bachelor-real-time-detection/index.html projects/index.html tests/site.test.mjs
git commit -m "Add bachelor threat detection case study"
```

## Final verification

- [ ] Run `npm test` and confirm 4/4 passing.
- [ ] Run `npm run build` and confirm the static build completes.
- [ ] Review `git diff origin/main...HEAD` against every Global Constraint and Review Focus item.
- [ ] Confirm the PR targets current `main` and does not merge it.

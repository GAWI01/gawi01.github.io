# Bachelor Case Study Design

## Intent

Add an English, evidence-based bachelor project case study to GAWI so employers can understand the security engineering research, Gabriel's documented role, and the limits of the result without receiving the private group report or operational details.

## Goals

- Present the January-May 2025 Kristiania bachelor project for Orange Business Norway as a research proof of concept.
- State Gabriel's documented role as Systems Coordinator (`systemansvarlig`) separately from team outcomes.
- Explain the intended streaming architecture and the two component paths documented in the report.
- Make the case study prominent on the home page, project index, documentation index, and public CV.
- Preserve the existing static HTML/CSS design, accessibility conventions, and relative-link behavior.

## Non-goals and anti-goals

- Do not publish or link the full group report, project description, private repository, or screenshots containing internal details.
- Do not name other students, expose internal infrastructure, or reproduce credentials, addresses, hostnames, resource allocations, or access methods.
- Do not claim a production-ready system, full end-to-end streaming integration, measured latency or throughput, validated false-positive rates, completed Elastic Agent client integration, or completed SigmaHQ integration.
- Do not attribute the group's technical implementation solely to Gabriel.

## Evidence boundary

The report documents Gabriel as Systems Coordinator with administrative follow-up responsibility for system work while all team members contributed across areas. It documents a five-person research team, a Kafka-to-Spark demonstration that parsed CSV-formatted events and matched an MD5 value, and a separate Spark/DataFrame-to-Elasticsearch demonstration visualized in Kibana. It also documents compatibility problems in the direct streaming path, a CSV cache workaround, and unfinished side goals. The earlier project description supplies the original research question and intended architecture, not completed results.

## Approach

1. **Recommended: standalone case study with a newly authored abstract diagram.** This matches the existing ATLAS and Bajazzo pages, keeps sensitive screenshots private, and makes evidence limits visible.
2. **Short project card only.** Lower risk, but it would omit the strongest evidence about Gabriel's role and the project's research value.
3. **Publish extracts from the report.** Rejected because screenshots and report pages contain other students' details and internal implementation information.

## Design

Create `projects/bachelor-real-time-detection/` using the existing `pagehead`, `casegrid`, `flow`, `note`, and `metrics` patterns. Lead with the research question, then separate Gabriel's role, the intended architecture, demonstrated team results, and limitations. The diagram will show the intended pipeline and label the two demonstrations as separate component paths rather than implying a complete production pipeline.

Place the project first on the home page and project index because it is directly relevant to cybersecurity roles. Add a reviewed-summary entry to Documentation, correct the inaccurate bachelor-project sentence in the public CV, add legacy hash aliases, and update the README evidence inventory.

## Verification

Add a route-discoverability test before implementation. Run the full Node test suite and static build, scan the public files for excluded names and infrastructure markers, and visually inspect the case study and updated indexes at desktop and mobile widths.

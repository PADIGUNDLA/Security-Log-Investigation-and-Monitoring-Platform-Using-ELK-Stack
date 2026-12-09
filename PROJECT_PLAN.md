# Security Log Investigation and Monitoring Platform

## Goal

Create a responsive, GitHub Pages-compatible security operations dashboard that lets a user investigate a safe, synthetic set of security events without requiring credentials, a backend, or external services.

## First-version scope

- Show event volume, critical/high-priority counts, and a time-bucket activity chart.
- Search event details and filter by severity and time range.
- Select an event to inspect its fields and download the currently visible events as CSV.
- Include realistic but entirely synthetic endpoint, identity, and network event examples.
- Deploy the static demo with GitHub Actions and GitHub Pages.

## Architecture

- `index.html`, `styles.css`, and native JavaScript modules form the static web app.
- `src/data.js` creates relative-time synthetic events so the dashboard remains current.
- `src/dashboard.js` contains reusable filtering, aggregation, and CSV helpers.
- `src/app.js` renders the UI and binds accessible controls.
- Node's built-in test runner validates the data helpers without third-party packages.

## ELK relationship and boundaries

This first version is a static demonstration; it does not connect to Elasticsearch,
Logstash, Kibana, or real log sources. GitHub Pages cannot host the ELK services.
A later production iteration would need a separately hosted ELK deployment and a
secured API/backend between the public UI and Elasticsearch. Do not expose
Elasticsearch directly to the browser or publish sensitive logs in this demo.

## Acceptance checks

- The dashboard loads with synthetic events and updates summary metrics when filters change.
- Search, severity, time range, event inspection, and CSV export work.
- The layout remains usable on narrow screens and honors reduced-motion preferences.
- `npm test` passes; GitHub Actions can publish the static files to Pages.

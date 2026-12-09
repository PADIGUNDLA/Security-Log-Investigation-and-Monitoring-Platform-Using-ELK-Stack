# Security Log Investigation and Monitoring Platform

A static security operations dashboard demo powered by synthetic security events. It includes summary metrics, an activity chart, event search and filters, an event detail view, and CSV export.

> **Scope:** This GitHub Pages version is a front-end demonstration. It does not connect to ELK, real log sources, or production systems. Do not enter sensitive information.

## Run locally

Requires Node.js 18+ for the built-in test runner. Serve the static files from this directory using any static file server. For example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

Run the focused unit tests:

```powershell
npm test
```

## Publish to GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static site after a push to the repository's default branch. In the GitHub repository, enable **Settings → Pages → Build and deployment → GitHub Actions**. The first successful workflow run will provide the Pages URL in the run summary.

This workspace does not have a remote for a new project repository. To publish, add these files to a repository you control and push them; do not use an unrelated repository's remote.

## Connecting an ELK deployment later

This demo intentionally has no Elasticsearch connection. A real integration needs a separately operated ELK cluster plus an authenticated backend/API, authorization, retention controls, and safe handling of sensitive logs. Do not expose Elasticsearch directly to a public browser or put credentials in this static site.

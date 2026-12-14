# nextjs-starter

Next.js starter with my most used packages, prepared configs and a ready GitLab pipeline.

## Features

- Next.js 16 (App Router, Turbopack), React 19, TypeScript strict
- Docker setup (`nextjs/Dockerfile` for dev, `nextjs/Dockerfile.prod` for production) and Docker Compose
- Content Security Policy and security headers in `next.config.js` (configured via `CSP_*` env vars)
- SVGR (import SVGs as components, Turbopack rule)
- i18n routing `de`/`en` with `next-i18n-router` + `i18next`
- Sass, base styles, variables/mixins, self-hosted Open Sans (no third-party requests, DSGVO)
- Formik for forms
- ESLint 9 (flat config), Stylelint, Jest + React Testing Library, Cypress
- GitLab CI (shared templates, semver tags, changelog, release), Helm chart, Dependabot
- `next-devtools-mcp` for Claude Code (`.mcp.json`)

## Get started

```sh
cp nextjs/.env.dist nextjs/.env
docker compose up -d
```

The app is served on http://localhost.

### Commands (inside the container)

```sh
docker compose exec nextjs npm run lint:all    # tsc + eslint + stylelint
docker compose exec nextjs npm run lint:fix    # eslint --fix
docker compose exec nextjs npm run test:unit   # Jest
docker compose exec nextjs npm run test        # Cypress e2e (headless, app must be running)
```

## Pipeline

See `.gitlab-ci.yml`. Merge requests to `main` are linted (shared templates) and can be deployed to preview manually;
a tag (created automatically from the MR semver label) builds the image, creates the release and deploys to live.
Before the first run set the `PREVIEW_*` / `LIVE_*` variables in `.gitlab-ci.yml`, the file variables `VALUES_PREVIEW`
and `VALUES_LIVE` (see `helm/nextjs/values.example.yaml`) and the registry credentials in
`helm/nextjs/.dockerconfigjson`.

## Developer agreements

### Commit message format (for changelog entry)

```
<Commit message subject>

<Commit message description>

Changelog: feature
```

Accepted `Changelog` values: `added`, `fixed`, `changed`, `deprecated`, `removed`, `security`, `performance`, `other`.

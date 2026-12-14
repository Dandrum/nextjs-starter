---
description: System architecture: topology, routing/entrypoints, data stores, external integrations
---

# Architecture

## Topology

One deployable: the Next.js app in `nextjs/` (Node 22, Next 16, React 19, Turbopack). No backend service, database,
queue or API layer exists. Dev runs via `docker-compose.yml` (`nextjs` service, `npm run dev`); production is built from
`nextjs/Dockerfile.prod` (the app is built on container start by `entrypoint.sh`, because CSP and `NEXT_PUBLIC_*` values
come from the runtime environment) and deployed with the Helm chart in `helm/nextjs/`.

## Routing / entrypoints

- `src/proxy.ts` - runs `i18nRouter` (next-i18n-router) on everything except `api`, `_next/*`, `assets`,
  `favicon.ico`, `sw.js`. Locales and default are in `src/utils/i18/settings.ts` (`de` default, `en`, prefix always).
- `src/app/layout.tsx` - root layout: `<html lang>`, Open Sans class, translation provider, metadata/viewport (title,
  description, verification are empty placeholders to fill per project). Reads locale from the `NEXT_LOCALE` cookie.
- `src/app/[lang]/layout.tsx` + `page.tsx` - localized pages (server components); `generateStaticParams` per language.
- `src/app/not-found.tsx`, `global-error.tsx` - error pages.
- No `route.ts` API handlers exist yet.

## Data stores

None. Translations are static JSON bundled with the app; the only state is the `NEXT_LOCALE` cookie.

## External integrations

- CSP: `next.config.js` builds the Content-Security-Policy header from `CSP_*` env vars (default, connect, script,
  image, style, frame, frame-ancestors domains); enforced when `APP_ENV=production`, `Report-Only` otherwise.
- Next.js DevTools MCP (`.mcp.json`): dev-time only, talks to `/_next/mcp` of the running dev server.

## CI/CD (`.gitlab-ci.yml`)

Stages: `check` -> `versioning` -> `build` -> `release` -> `deploy` -> `postcheck`. The check/versioning/release jobs
(eslint, stylelint, accessibility, MR labels, tag, changelog, release, registry cleanup, dependabot) come from the
shared project `your-group/gitlab-shared-ci`; this repo only sets the path variables (`ESLINT_PATH`, ...). Local jobs:

- MR to `main` (not draft): manual `preview_build` -> `preview_deployment` (Helm, namespace `PREVIEW_K8_NAMESPACE`,
  values from file variable `VALUES_PREVIEW`), manual `preview_remove`.
- Tag: `prod_build` (image `nextjs:<tag>` + `latest`) -> `prod_deployment` (Helm, file variable `VALUES_LIVE`, after
  `create_release`).
- The tag is created automatically on `main` by the shared create-tag job from the MR semver label.

Helm values (`values.yaml`, `values_preview.yaml`) are gitignored; `helm/nextjs/.dockerconfigjson` is a placeholder
for the registry pull credentials.

## Gotchas

- The `PREVIEW_*` / `LIVE_*` variables in `.gitlab-ci.yml` are placeholders (`example.com`, `starter-*`) - set them per
  project.
- The default branch of this repo is `master`, the pipeline rules target `main`.

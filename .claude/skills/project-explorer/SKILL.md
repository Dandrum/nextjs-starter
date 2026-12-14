---
name: project-explorer
description: This skill should be used when the user asks "where should this go", "where is X handled", "which file do I edit for Y", "find the right place for this feature", or when starting any non-trivial task in this Next.js starter and it is not yet clear which file a change belongs to. Provides a map of the app's actual layout (nextjs/src, i18n, styles, CSP, tests) and a decision tree for new code.
version: 1.0.0
---

# Project Explorer

## Overview

A Next.js 16 starter (App Router, React 19, TypeScript strict, Sass, i18n routing de/en, CSP header, SVGR,
self-hosted Open Sans). All app code is in `nextjs/` (source root `nextjs/src`, alias `@/*`). Does **not** exist:
API routes (`route.ts`), database, auth, state management. Treat the map below as the
already-done discovery pass: verify with a narrow Glob/Grep only the files your task touches.

## Layout map

| Area | What's there now |
|---|---|
| `nextjs/src/app/layout.tsx` | Root layout: html/lang, Open Sans, `TranslationProvider`, `generateMetadata` (empty placeholders), viewport |
| `nextjs/src/app/[lang]/` | Localized pages: `layout.tsx` (renders `LanguageSwitcher`), `page.tsx` (hello-world with `t('world')`) |
| `nextjs/src/app/{not-found,global-error}.tsx` | Error pages (404 renders `components/Error/404.js`) |
| `nextjs/src/proxy.ts` | `next-i18n-router` redirect/prefix logic (Next 16 `proxy`, formerly middleware) |
| `nextjs/src/utils/i18/` | `settings.ts` (locales, proxy), `i18n.ts` (client options), `index.ts` (`initTranslations`, server), `client.ts` (`useTranslation`), `TranslationProvider.tsx`, `locales/{de,en}/translation.json` |
| `nextjs/src/atoms/` | Small reusable UI: `LanguageSwitcher/` (component, scss module, flag jpgs), `Breakpoints.tsx` (dev-only console logger) |
| `nextjs/src/components/` | Composed components; currently only `Error/404.js` |
| `nextjs/src/styles/` | `index.scss` (entry), `main.scss`, `variables.scss` (colors, `calc-em`, breakpoint mixins), `normalize.css`, `loadFonts.ts` + `fonts/*.woff2` |
| `nextjs/src/utils/` | `formValidation.ts` (empty Formik validator), `types.ts` |
| `nextjs/next.config.js` | Security headers, CSP (from `CSP_*` env), SVGR Turbopack rule, removeConsole in prod |
| `nextjs/Dockerfile`, `Dockerfile.prod`, `entrypoint.sh` | Dev image (`npm run dev`) and prod image (build + start) |
| `nextjs/.env.dist`, `.env.test` | Env templates (real `nextjs/.env` is gitignored) |
| `docker-compose.yml`, `nextjs/Dockerfile*` | Dev stack (port 80 -> 3000) and prod image (build on container start) |
| `nextjs/{eslint.config.mjs,.stylelintrc.json,jest.config.js,cypress.config.ts}`, `nextjs/tests/unit`, `nextjs/cypress/e2e` | Lint config, Jest unit tests, Cypress e2e specs |
| `.gitlab-ci.yml`, `.gitlab/`, `helm/nextjs/` | Pipeline (shared templates from `your-group/gitlab-shared-ci`), MR/issue templates, Helm chart (values via CI file variables) |
| `.mcp.json` | next-devtools MCP (Next 16 `/_next/mcp`) |

## Decision tree: where does new code go?

- **New page/route**: `nextjs/src/app/[lang]/<route>/page.tsx` (server component, `await props.params`,
  `initTranslations(lang)`); copy `app/[lang]/page.tsx`. Non-localized routes (API, files) must be excluded in the
  `proxy.ts` matcher or live under `api/`.
- **New reusable UI element**: `nextjs/src/atoms/<Name>/index.tsx` + `<Name>.module.scss` (copy `LanguageSwitcher`);
  bigger compositions in `src/components/`.
- **New translation text**: add the key to both `locales/de/translation.json` and `locales/en/translation.json`.
- **New language**: `utils/i18/settings.ts`, `utils/i18/i18n.ts`, `atoms/LanguageSwitcher/index.js`, `app/layout.tsx`
  (`alternates.languages`), new `locales/<lang>/translation.json`.
- **New global style / token / mixin**: `src/styles/variables.scss` (tokens, mixins) or `main.scss`.
- **New font or icon**: self-host (`.woff2` into `src/styles/fonts` + `loadFonts.ts`; inline SVG or `lucide-react`).
  Read `.claude/rules/datenschutz.md`.
- **New API endpoint**: `nextjs/src/app/api/<name>/route.ts` (the proxy already skips `api`).
- **New third-party integration**: check `.claude/rules/datenschutz.md` first; env values go to `.env.dist`/`.env.test`
  and, if the browser contacts the domain, to the matching `CSP_*` var.
- **New config/env value**: declare in `.env.dist` and `.env.test`; server-only unless prefixed `NEXT_PUBLIC_`.
- **New test**: unit `nextjs/tests/unit/*.test.ts(x)` (Jest), e2e `nextjs/cypress/e2e/*.cy.ts`; see `writing-tests` skill and `.claude/rules/testing.md`.

## Gotchas (verified)

- Languages are configured in three places (`settings.ts`, `i18n.ts`, `LanguageSwitcher/index.js`) - keep in sync.
- `loadFonts.ts` marks the 600 and 400 weights as `style: 'italic'` although the files are the upright cuts - suspicious
  but existing; don't "fix" unasked.
- Indentation differs between files (4 spaces in `app/`, `utils/`; 2 in `atoms/`): match the file.
- README mentions `next-i18next`, but the code uses `next-i18n-router` + `i18next`/`react-i18next`.

## Keeping this skill accurate

Whenever a task adds a new area, add or update its row in the same change. One line per row; long explanations go into
`.claude/rules/*.md`.

# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A Next.js starter ("next-starter"): App Router, TypeScript (strict), Sass, i18n routing (`de` default, `en`), a
Content-Security-Policy header config, SVGR and self-hosted Open Sans. It is a template for new projects, so there is
almost no business logic yet. Pipeline and Helm chart are preparation files (neutral placeholders, not active here).

## Repo layout

- `nextjs/` - the whole app (`package.json`, `next.config.js`, `Dockerfile`, `Dockerfile.prod`, `src/`, `tests/`,
  `cypress/`)
- `docker-compose.yml` - dev setup (service `nextjs`, port 80 -> 3000, `./nextjs` mounted at `/app`)
- `nextjs/.env.dist` / `nextjs/.env.test` - env templates (copy `.env.dist` to `nextjs/.env`, gitignored)
- `.gitlab-ci.yml` / `.gitlab/` - CI (shared templates from `your-group/gitlab-shared-ci`), MR/issue templates, dependabot
- `helm/nextjs/` - Helm chart for k8s (preview + live); values come from CI file variables, see `values.example.yaml`
- `.mcp.json` - `next-devtools-mcp` (Next.js docs + running dev server errors/routes/logs)
- `.claude/` - rules and skills (below)

## Architecture

Single Next.js 16 app (React 19, Turbopack), no backend, no database, no API routes yet. `src/proxy.ts` (formerly
middleware) routes every request through `next-i18n-router`, so all pages live under `src/app/[lang]/`. Translations
are JSON files in `src/utils/i18/locales/<lang>/translation.json`. Details: `.claude/rules/architecture.md` and
`.claude/rules/nextjs.md`.

## Commands

Everything runs in the dev container; prefix npm commands with `docker compose exec nextjs` (the app dir is `/app`).

- `docker compose up -d` - start the dev environment (needs `nextjs/.env` copied from `nextjs/.env.dist`)
- `docker compose exec nextjs npm install <pkg>` - add a dependency
- `docker compose exec nextjs npm run test:unit -- <path/to/file.test.tsx>` - a single Jest unit test file
- `docker compose exec nextjs npm run test` - Cypress e2e, headless (maintainer / CI only; needs the app running)
- `docker compose exec nextjs npm run lint:all` - `tsc --noEmit` + eslint + stylelint (maintainer / CI only)
- `docker compose exec nextjs npm run lint:fix` / `stylelint:fix` - autofix (maintainer only)

## Working rules for Claude

- **Run only the test you wrote** (single test / single file). Never run the full suite, formatter/linter or static
  analysis on your own and never do post-implementation "verification" passes - the maintainer runs the CI gate by hand.
- Don't commit or push unless asked. New commits, never amend. Commit messages end with a changelog trailer
  (`Changelog: added|fixed|changed|deprecated|removed|security|performance|other`) so the pipeline can build the changelog.
- Prefer the simplest implementation that satisfies the task; no gold-plating beyond what was asked.
- Match surrounding code (comment density, naming, idiom): single quotes, no semicolons, spaces inside `[ ]` and `{ }`.
- UI work: SCSS modules next to the component (`Foo.module.scss`), shared tokens/mixins in `src/styles/variables.scss`.
  No mockup folder exists.
- DSGVO: no third-party requests from pages users load (fonts, CDNs, analytics) - `.claude/rules/datenschutz.md`.
  Note `font-src 'self'` in the CSP.
- Next.js questions: use the `next-devtools` MCP (`nextjs_docs`, and `nextjs_index` / `nextjs_call` against the running
  dev server) instead of guessing at Next 16 APIs.

## Claude setup (`.claude/`)

- **User-level (global, in `~/.claude`, shared across projects):** skills `gitlab` (GitLab MCP), `implement-gitlab-issue`
  (spec -> approval -> tests first -> plan -> implementation -> MR), `refine`, `fix-errors`, `ssh`, `project-explorer`; agents
  `spec-agent`, `test-agent`, `implementation-agent`. They read the project facts from **`.claude/project.md`** (GitLab path,
  labels, assignee, commands, commit convention, test policy) and the code map from **`.claude/project-map.md`** (keep it current).
- Secrets for these skills (GitLab token for Error Tracking, SSH host/credentials) live in the gitignored **`.claude/.env`**.
- **Project-specific:** `writing-tests`, plus `rules/`.
- `specs/`: specs written by the pipeline (gitignored).


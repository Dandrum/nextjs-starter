# Project facts

Read by the user-level skills and agents (`gitlab`, `implement-gitlab-issue`, `refine`, `fix-errors`, `ssh`, `project-explorer`,
`spec-agent`, `test-agent`, `implementation-agent`). Keep it short and factual. Secrets live in the gitignored `.claude/.env`.

> Starter repo: when you create a project from it, replace the values below (see `claudeCodeInitials/templates/project.md` and
> the `init-project` skill). This repo itself lives on **GitHub** (`Dandrum/nextjs-starter`, branch `master`): the GitLab-based
> skills (`gitlab`, `implement-gitlab-issue`, `refine`, `fix-errors`) do not apply here; use `gh` for pull requests.

- **GitLab project**: `<group>/<project>` (none for this starter itself; GitHub: `Dandrum/nextjs-starter`)
- **Default target branch**: `master` (starter) - projects created from it usually use `main`
- **MR assignee id**: `<numeric GitLab user id>`
- **MR labels**: `<semver patch|minor|major | none>`
- **MR state**: ready, never `Draft:`.
- **Stack**: Next.js (App Router) in `nextjs/`, Jest unit tests + Cypress e2e, Docker Compose, Helm.
- **Code root**: `nextjs/src/`
- **Test dir**: `nextjs/tests/` (Jest unit/component tests) and `nextjs/cypress/e2e/`
- **Run commands**: only inside the container: `docker compose exec nextjs <cmd>`.
- **Formatter**: none - the maintainer runs `npm run lint:all` / `lint:fix` / `stylelint:fix`.
- **Test policy**: `single`
- **Test one**: `docker compose exec nextjs npm run test:unit -- <path/to/file.test.tsx>` (Cypress only on request)
- **Commit convention**: `Changelog: added|fixed|changed|deprecated|removed|security|performance|other` trailer as the last paragraph; new commits, never amend.
- **Translations**: `<i18n files and languages>`
- **Specs dir**: `.claude/specs/` (gitignored).
- **Map of the code**: `.claude/project-map.md`.

## Error sources (`fix-errors`)

- **GitLab Error Tracking**: `<yes | no>`
- Umami: `<none | website id + MCP server>`

## Refine checklist (additions)

- Backend API contract, cache revalidation, i18n keys in all languages, CSP, accessibility.

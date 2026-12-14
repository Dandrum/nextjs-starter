---
description: Testing conventions of this project (Jest unit tests, Cypress e2e; what to run when)
---

# Testing

## Which tests to run (important for agents)

- While implementing run **only the test you wrote or changed**:
  `docker compose exec nextjs npm run test:unit -- tests/unit/<file>.test.tsx`. A whole-file run once that file is
  finished is fine.
- **Never run the full suite, the formatter/linter or static analysis during implementation**
  (full suite: `npm run test:unit` / `npm run test`; lint: `npm run lint:all`, which also runs `tsc --noEmit` and
  stylelint). The maintainer runs the CI gate by hand. Do not run "verification" passes (curl, builds, manual checks)
  after implementing either - write a test instead.
- Run everything inside the dev container (`docker compose exec nextjs ...`), as `CLAUDE.md` says.

## Suites and layout

- **Unit/component**: Jest 30 + React Testing Library, `nextjs/jest.config.js` (via `next/jest`, jsdom, alias `@/*`),
  setup in `jest.setup.js` (jest-dom matchers). Files: `nextjs/tests/unit/**/*.test.ts(x)`
  (examples: `Error404.test.tsx`, `formValidation.test.ts`). Script: `npm run test:unit`.
- **End-to-end**: Cypress, `nextjs/cypress.config.ts`, specs in `nextjs/cypress/e2e/*.cy.ts` (example:
  `Landingpage.cy.ts`), own `cypress/tsconfig.json`. They need the running app (`CYPRESS_BASE_URL`, default
  `http://localhost`) and the Cypress binary, so they run on the host / in CI, not in the alpine dev image.
  Scripts: `npm run test` (headless), `npm run cypress` (interactive).
- Cover positive, negative and boundary input (see the `writing-tests` skill).

## Data and state

No database. Anything locale-dependent should be tested for both `de` and `en`.

## Things that need special handling

- External services: always mocked, never real calls (none are wired up yet).
- `.env.test` exists (`APP_ENV=test`) for test runs.
- Server components that call `initTranslations` read JSON via dynamic import - test them through the exported async
  function with a `params` Promise. Components using `next/navigation` hooks need those hooks mocked
  (`jest.mock('next/navigation', ...)`).
- Accessibility/Lighthouse checks run only in CI (shared templates), not locally.

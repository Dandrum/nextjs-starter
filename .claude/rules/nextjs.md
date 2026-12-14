---
description: Next.js / TypeScript / SCSS conventions used in nextjs/src
globs: "nextjs/**/*.{ts,tsx,js,jsx,scss,json}"
---

# Next.js conventions

## Style and static analysis

- ESLint 9 flat config (`nextjs/eslint.config.mjs`, `eslint-config-next` core-web-vitals + typescript, jsx-a11y rules,
  `import/order`), Stylelint (`.stylelintrc.json`, SCSS) and `tsc --noEmit` (strict): `npm run lint:all`. No Prettier. `next lint` no longer exists in Next 16. Enforced rules: single quotes, **no semicolons**, `1tbs` braces,
  `object-curly-spacing: always` and `array-bracket-spacing: always` (`[ 'a', 'b' ]`, `{ a }`), **no trailing commas**.
- Indentation: 4 spaces in `app/`, `utils/`, `next.config.js`; older files (`atoms/`) use 2. Match the file you edit.
- Path alias `@/*` -> `src/*`. Mixed `.ts/.tsx` and `.js` (`allowJs`); write new files in TypeScript.

## Patterns in use

- Pages/layouts: server components under `src/app/[lang]/` (example: `page.tsx`). Always `await props.params` (Next 15+,
  params is a Promise) and get texts with `await initTranslations(lang)` -> `t('key')`.
- Client components: `'use client'` first line; use `useTranslation(lng)` from `@/utils/i18/client`.
- Reusable UI: `src/atoms/<Name>/index.(js|tsx)` + `<Name>.module.scss` (example: `LanguageSwitcher`).
  Larger composed pieces go to `src/components/`.
- Styles: global in `src/styles/` (`index.scss` -> `normalize.css`, `main.scss`); tokens, `calc-em()` and breakpoint
  mixins (`for-phone-only`, `from-desktop-up`, ...) in `variables.scss`. Component styles are CSS modules.
- i18n: add every key to **both** `src/utils/i18/locales/de/translation.json` and `.../en/translation.json`. Supported
  languages are listed in `utils/i18/settings.ts` (used by `proxy.ts`) and again in `utils/i18/i18n.ts` and
  `atoms/LanguageSwitcher/index.js` - keep them in sync when adding a language.
- Forms: Formik (`formik`); `src/utils/formValidation.ts` is the (currently empty) validator hook.

## Authorization, validation, error handling

No auth exists. Errors: `app/not-found.tsx` renders the 404 component, `app/global-error.tsx` is the last-resort
error boundary. There is no error tracking.

## Migrations / schema changes

No database.

## Gotchas

- Fonts must stay self-hosted: `src/styles/loadFonts.ts` uses `next/font/local` with `.woff2` in `src/styles/fonts/`
  (CSP has `font-src 'self'`). Never use `next/font/google` or a Google Fonts `<link>`.
- `next.config.js` is CommonJS with 4-space indentation and the SVGR Turbopack rule (`import Icon from './x.svg'` gives
  a React component).
- `next.config.js` strips `console.*` except `error` in production; `Breakpoints` (console breakpoint logger) only
  renders when `APP_ENV === 'development'`.
- The CSP header is `Content-Security-Policy` when `APP_ENV=production` (else `Report-Only`); new external domains must be added to the `CSP_*` env vars - but see
  `datenschutz.md` before adding any.
- `generateMetadata` in the root layout has empty title/description placeholders: fill per project.
- Next 16: Turbopack is the default bundler (do not add a `webpack()` config, the build would fail - use the
  `turbopack.rules` entry in `next.config.js`); `middleware.ts` is now `src/proxy.ts` (export `proxy`, Node runtime
  only); there is no `next lint`, lint with `eslint .`.

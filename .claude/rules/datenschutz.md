---
description: Datenschutz (DSGVO/GDPR) - no third-party requests from pages users load, personal data handling
---

# Datenschutz (DSGVO)

> Keep this rule if the product serves users in the EU/Germany (or delete it). Adapt the "Project specifics" section.

The app must comply with the Datenschutz-Grundverordnung (DSGVO/GDPR), see https://dsgvo-gesetz.de/. Loading
third-party resources leaks visitor data (at minimum the IP address, often more) to that third party before a user has
made any choice about it, and German courts have found unconsented third-party font/analytics loading to be a DSGVO
violation (e.g. LG Muenchen I, Google Fonts, 2022).

## Concrete rule: no third-party network requests from pages users load

Any `<link>`, `<script src>`, `@font-face src: url(...)`, `<img src>`, iframe, or fetch/XHR that points at a domain
other than the app's own (fonts.googleapis.com/fonts.gstatic.com, a CDN, an analytics or tracking endpoint, an embedded
map/video widget, ...) sends the visitor's IP (and whatever else the request carries) to that third party on page load,
with no consent gate. Don't add one. If a design mockup or a copy-pasted snippet includes one (Google Fonts `<link>`
tags are the recurring offender), self-host the asset instead:

- **Fonts**: download the `.woff2` file(s) and bundle them with the app using a *relative* `url()` in the local
  `@font-face` (a root-absolute path breaks under most dev servers). The "latin" Unicode subset covers German; don't
  ship subsets nobody reads.
- **Icons**: inline SVG or a component, not an icon font/CDN.
- **Analytics / error tracking / maps / embeds**: self-host where practical, keep error tracking server-side. If
  something genuinely cannot be self-hosted, it needs an explicit consent mechanism before it loads, which is a
  product decision: flag it to the user rather than wiring it in silently.

## Personal data handling

- Don't log, dump or echo full personal data (email, IP, password, 2FA secrets) where it outlives the request
  unnecessarily - application logs and error trackers get what is needed to debug, not a copy of the user record.
- Account deletion and data export (DSGVO Art. 15 access / Art. 17 erasure): check that related tables, uploaded files
  and backups are covered - "delete the row" is not enough.
- Backups, mail/payment providers, storage targets and every other third-party service process personal data once wired
  up. When implementing one, check it has a legal basis and a data processing agreement (AVV/DPA) - not after.
- Cookies: only strictly necessary ones (session, CSRF, auth) without consent. Everything else needs consent and must be
  listed in the Datenschutzerklaerung.

## Project specifics

- No exceptions today: fonts (Open Sans) are self-hosted via `next/font/local`, flags are bundled JPGs, icons come from
  `lucide-react` (inline SVG components).
- Cookies: only `NEXT_LOCALE` (language choice, set by `next-i18n-router`). No analytics cookies.
- No third-party endpoints are contacted. Error tracking was removed from the starter; if a project adds one, keep it
  server-side, get a DPA and mention it in the Datenschutzerklaerung first.
- No legal pages (Impressum, Datenschutzerklaerung) exist in this starter; each project adds its own.

# infloops.studio

The independent digital studio of Anurag Tyagi, Solution Architect & FDE. Astro, Tailwind CSS, self-hosted type, and a small progressive-enhancement script. Five pages: Home, Work, Services, Studio, Contact.

## Local development

Node 24 is required. With nvm: `nvm use`, then `npm ci`.

- `npm run dev` — development at http://localhost:4321/infloops-studio/
- `npm run check` — Astro and TypeScript diagnostics
- `npm run build` — static output plus hash-based CSP
- `npm run preview` — serve the production build
- `npm run audit:site` — check generated routes, internal references and CSP

For a production validation pass, run `npm run check`, `npm run build`, then
`npm run audit:site`. The audit reads the generated `dist/` output, so build first.
These are the scripts defined in `package.json`; no separate lint or test script
is configured.

## Publishing

The Pages workflow builds the production site on pushes to main, validates pull requests, and supports manual dispatch for an owner preview from a feature branch. Set repository Settings → Pages → Source to GitHub Actions. No custom domain is configured: infloops.studio is the brand, not a claim of domain ownership. For a future domain, set SITE_URL and BASE_PATH in the build environment, then add DNS and configure Pages separately.

## Content and interaction

Content lives in `src/data/site.ts`. Project images are captures of the real project previews, not generated product mock-ups. Home shows two featured project cards; Work shows all three evidenced projects. Udasina Foundation is always described as in progress — launching soon. Service descriptions are capabilities to scope, not claims of past client results. No commercial results, clients, testimonials or service rates are invented.

The contact brief opens a prefilled email in the visitor's mail app; it does not submit data to a server. Its direct email fallback works without JavaScript. No analytics, trackers or third-party runtime requests. Motion and the cursor ornament are disabled for reduced-motion and coarse-pointer users. The native cursor is never hidden.

## Security

GitHub Pages cannot configure custom response headers. Every HTML document includes a build-generated Content-Security-Policy meta tag with exact SHA-256 script hashes, no unsafe-inline/eval, and self-only assets. JSON-LD and the early theme preference script are hash-authorized. Dynamic transforms use Web Animations, not inline style attributes. Anti-framing headers cannot be enforced on Pages and are not claimed.

## Design provenance

Original Apex AT composition: emerald #0B3D2E, gold #C9A96E, cloud #F0EEE9, restrained Signal Lime. Structural references only: Rauno Freiberg's attention to interaction detail, Brittany Chiang's readable project narratives, and Linear's section rhythm. No source code, layout, copy, client claims, or brand assets copied from those references.

## Quality

See the PR for measured Lighthouse and live-preview verification. The first release is an owner feel-check, not final brand approval.

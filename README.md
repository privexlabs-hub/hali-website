# Hali marketing site

Hali's marketing homepage, built with Next.js 16 (App Router, TypeScript). It was ported from the Claude Design file `Hali Marketing Site.dc.html` and the Hali Design System v1.4.0.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Pages

- `/` is the marketing homepage.
- `/legal/privacy`, `/legal/cookies`, `/legal/terms` and `/legal/dpa` are the legal pages, from the design system's `ui_kits/marketing/legal`. They're marked **Draft for legal review**: fill in the bracketed items and get counsel's sign-off, then remove `DraftNotice`.
- `/sign-in`, `/sign-up`, `/reset-password` and `/check-email` are the auth screens, from `ui_kits/patterns/Auth`. They're front-end only: the stubs in `src/lib/auth.ts` copy the prototype's behaviour, and sign-in always reports a mismatch.
- The 404 page comes from `ui_kits/patterns/States`.
- The cookie banner appears on every page until the visitor chooses. "Cookie settings" in the footer re-opens it. The choice is stored as `hali_consent`. Gate any analytics on `hasAnalyticsConsent()` from `src/lib/consent.ts`.
- The favicon, apple icon, OG image, PWA icons and manifest are generated from the design system's SVG masters. `robots.txt` and `sitemap.xml` are generated too, with the origin set in `siteConfig.url`.

## Structure

- `src/app/` holds the root layout (fonts, global CSS, the no-flash theme script, the cookie banner) and every route.
- `src/styles/hali/` holds the design-system tokens, copied from the design system's `tokens/*.css`.
- `src/components/hali/` holds typed React ports of the design-system components the page uses. They come from the design system's compiled `_ds_bundle.js`.
- `src/components/site/` holds the page sections: header, hero, problem, how it works, for clients, trust, tools, FAQ, pilot form and footer.
- `src/lib/site-config.ts` holds `url` and the design's two editable props: `ctaLabel` (the call-to-action label) and `defaultTheme` (`system`, `light` or `dark`).

## Notes

- **Fonts:** Geist and Geist Mono are self-hosted through `next/font/google`.
- **Icons:** the Lucide icon font comes from `lucide-static@0.460.0`. Use `<i class="icon-…">` or `<Icon name="…">`.
- **Theme:** the visitor's choice is saved in `localStorage` under the key `hali_mk_theme`. Without a saved choice, the page follows the system setting.
- **Pilot form:** submissions post to the "Join the pilot" Google Form (`src/lib/pilot-form.ts`). If you edit that form's questions, update the entry IDs and team-size options there.
- **`.oxlintrc.json`:** this is the design system's adherence lint config, copied for reference only. It isn't wired into the build.

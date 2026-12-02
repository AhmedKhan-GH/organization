# Asset References

Date: 29 November 2026.

The Sternbild sites load the brand icons, the Sternbild logo, and the Sternbild lockup from this site. Thus, one push to this repository updates every published site. This page records every place that loads an asset from this site.

## Base Address

Every external reference below starts with this address:

```
https://ahmedkhan-gh.github.io/organization/assets/
```

The master files live in `packages/sternbild-docs/sternbild_docs/assets/brand/`: the logo, the seal, the lockup, the wordmark, every application and research mark, the placeholder hexagon and the fonts. `scripts/build-lockup.py` writes `sternbild-lockup.svg`, `sternbild-wordmark.svg` and `atlas-wordmark.svg` there. The PNG exports of the logo and the application marks stay in `public/assets/`. The Assets page, at `https://ahmedkhan-gh.github.io/organization/assets/`, shows every master with its downloads. The build copies these masters to `public/assets/`, and GitHub Pages publishes them at the base address. When the site moves to a new domain, replace the base address in every row below. Then run the recheck command to find any unlisted reference.

## External References

The table holds 39 external references across six targets. A live row is on the published site, and a local row is committed locally without a push.

| Repository | Branch and State | File | Line | Asset |
|---|---|---|---|---|
| caliper | main, live on GitHub Pages | `README.md` | 2 | `caliper-icon-minerals.svg` |
| caliper | main, live on GitHub Pages | `site/index.html` | 8 | `caliper-icon-minerals-32.png` |
| caliper | main, live on GitHub Pages | `site/index.html` | 9 | `caliper-icon-minerals.svg` |
| caliper | main, live on GitHub Pages | `site/index.html` | 10 | `caliper-icon-minerals-180.png` |
| caliper | main, live on GitHub Pages | `site/index.html` | 505 | `caliper-icon-minerals.svg` |
| caliper | main, live on GitHub Pages | `site/index.html` | 2487 | `sternbild-lockup.svg` |
| caliper | branch site/renaissance-landing, local | `README.md` | 2 | `caliper-icon-minerals.svg` |
| caliper | branch site/renaissance-landing, local | `site/index.html` | 8 | `caliper-icon-minerals-32.png` |
| caliper | branch site/renaissance-landing, local | `site/index.html` | 9 | `caliper-icon-minerals.svg` |
| caliper | branch site/renaissance-landing, local | `site/index.html` | 10 | `caliper-icon-minerals-180.png` |
| caliper | branch site/renaissance-landing, local | `site/index.html` | 95 | `sternbild-lockup.svg` |
| compass | main, live on GitHub Pages | `apps/web/src/app/layout.tsx` | 15 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `apps/web/src/app/layout.tsx` | 16 | `compass-icon-minerals-32.png` |
| compass | main, live on GitHub Pages | `apps/web/src/app/layout.tsx` | 18 | `compass-icon-minerals-180.png` |
| compass | main, live on GitHub Pages | `apps/web/src/components/brand.tsx` | 6 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 10 | `compass-icon-minerals-32.png` |
| compass | main, live on GitHub Pages | `site/index.html` | 11 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 12 | `compass-icon-minerals-180.png` |
| compass | main, live on GitHub Pages | `site/index.html` | 118 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 164 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 178 | `sternbild-lockup.svg` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 9 | `astrolabe-icon-minerals-32.png` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 10 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 11 | `astrolabe-icon-minerals-180.png` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 79 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 10 | `astrolabe-icon-minerals-32.png` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 11 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 12 | `astrolabe-icon-minerals-180.png` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 145 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 328 | `sternbild-lockup.svg` |
| alidade | main, local (no remote) | `site/index.html` | 10 | `alidade-icon-minerals-32.png` |
| alidade | main, local (no remote) | `site/index.html` | 11 | `alidade-icon-minerals.svg` |
| alidade | main, local (no remote) | `site/index.html` | 12 | `alidade-icon-minerals-180.png` |
| alidade | main, local (no remote) | `site/index.html` | 135 | `alidade-icon-minerals.svg` |
| alidade | main, local (no remote) | `site/index.html` | 168 | `alidade-icon-minerals.svg` |
| alidade | main, local (no remote) | `site/index.html` | 185 | `alidade-icon-minerals.svg` |
| alidade | main, local (no remote) | `site/index.html` | 187 | `astrolabe-icon-minerals.svg` |
| alidade | main, local (no remote) | `site/index.html` | 195 | `sternbild-lockup.svg` |
| atlas | main, local (private) | `web/src/components/site-frame.tsx` | 7 | `atlas-icon-minerals.svg` |

## Internal Lockup and Wordmark References

This site loads `sternbild-lockup.svg` and `sternbild-wordmark.svg` through `AssetImage` from its own `basePath`:

| Repository | Branch and State | File | Line | Asset |
|---|---|---|---|---|
| organization | main, live on GitHub Pages | `components/landing/Masthead.tsx` | 9 | `sternbild-lockup.svg` |
| organization | main, live on GitHub Pages | `components/landing/Footer.tsx` | 11 | `sternbild-lockup.svg` |
| organization | main, live on GitHub Pages | `components/landing/Chart.tsx` | 155 | `sternbild-wordmark.svg` |
| organization | main, live on GitHub Pages | `components/landing/Chart.tsx` | 156 | `sternbild-wordmark.svg` |
| organization | main, live on GitHub Pages | `components/guide/Chrome.tsx` | 13 | `sternbild-lockup.svg` |
| organization | main, live on GitHub Pages | `components/guide/Chrome.tsx` | 59 | `sternbild-lockup.svg` |

## Account Pages

The Sternbild bar links Subscribe and Join Org to placeholder pages on this site until the live pages exist. Sign In already names its live address. The addresses are the constants `SUBSCRIBE`, `JOIN` and `SIGN_IN` in `public/shared/sternbild-bar.js`. When the live pages exist, change `SUBSCRIBE` and `JOIN` to their live addresses, and then remove the placeholder pages from `app/`.

| Button | Constant | Placeholder Page | Live Page |
|---|---|---|---|
| Subscribe | `SUBSCRIBE` | `/organization/subscribe/` (`app/subscribe/`) | `https://sternbild.ai/pricing` |
| Join Org | `JOIN` | `/organization/join/` (`app/join/`) | `https://sternbild.org/join` |
| Sign In | `SIGN_IN` | None | `https://sternbild.ai/login` |

## Research and Careers Pages

The bar links Research to `ORG + "/research/"` and Careers to `ORG + "/careers/"`. Both move with `ORG` when the site moves to `sternbild.org`. On 2 December 2026 every research blog domain showed a parked page. Thus the Research page shows each blog address as plain text marked "Opens soon", and each research project's `link` in `lib/projects.ts` sends the landing page and the footer to its entry on the Research page. When a blog serves its site, make its address a link in `app/research/page.tsx`, and remove that project's `link`.

## Local Copies

Some files remain local because a build step or local page reads them from disk:

- Atlas keeps `quarto/theme/atlas-icon-minerals.svg` and `latex/atlas-icon-minerals.pdf` for its book build. Update these two files manually after a master change.
- The Caliper landing branch keeps `site/assets/caliper-icon-minerals-web.svg` without SVG filters for crisp display in Safari.

## Recheck

Run this command in each repository to list every external reference to the base address:

```
git grep -n -I "ahmedkhan-gh.github.io/organization/assets/" -- . ':!node_modules'
```

The repositories are the Caliper worktrees under `~/.worktrees/caliper/`, `~/WebstormProjects/compass`, `~/RustroverProjects/astrolabe`, `~/WebstormProjects/alidade`, and `~/PycharmProjects/atlas`.

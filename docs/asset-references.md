# Asset References

Date: 29 November 2026.

The Sternbild sites load the brand icons and the Sternbild logo from this repository's published site. A change to an icon here therefore reaches every site after one push. This page lists every place that loads an asset from this site, so that the address can change everywhere when the site moves.

## Base Address

Every reference below starts with this address:

```
https://ahmedkhan-gh.github.io/organization/assets/
```

The masters live in `packages/sternbild-docs/sternbild_docs/assets/brand/`. The build copies them to `public/assets/`, and GitHub Pages publishes them at the base address. When the site moves to its own domain, for example `https://sternbild.org/assets/`, replace the base address in every row below. Then run the recheck command to find any reference that this page does not list.

## References

The table holds 38 references in six places. A row marked live is on the published site of its repository. A row marked local is committed but not published.

| Repository | Branch and State | File | Line | Asset |
|---|---|---|---|---|
| caliper | main, live on GitHub Pages | `README.md` | 2 | `caliper-icon-minerals.svg` |
| caliper | main, live on GitHub Pages | `site/index.html` | 8 | `caliper-icon-minerals-32.png` |
| caliper | main, live on GitHub Pages | `site/index.html` | 9 | `caliper-icon-minerals.svg` |
| caliper | main, live on GitHub Pages | `site/index.html` | 10 | `caliper-icon-minerals-180.png` |
| caliper | main, live on GitHub Pages | `site/index.html` | 507 | `caliper-icon-minerals.svg` |
| caliper | main, live on GitHub Pages | `site/index.html` | 2489 | `sternbild-logo.svg` |
| caliper | branch site/renaissance-landing, local | `HEAD` | README.md | `2` |
| caliper | branch site/renaissance-landing, local | `HEAD` | site/index.html | `8` |
| caliper | branch site/renaissance-landing, local | `HEAD` | site/index.html | `9` |
| caliper | branch site/renaissance-landing, local | `HEAD` | site/index.html | `10` |
| compass | main, live on GitHub Pages | `apps/web/src/app/layout.tsx` | 15 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `apps/web/src/app/layout.tsx` | 16 | `compass-icon-minerals-32.png` |
| compass | main, live on GitHub Pages | `apps/web/src/app/layout.tsx` | 18 | `compass-icon-minerals-180.png` |
| compass | main, live on GitHub Pages | `apps/web/src/components/brand.tsx` | 6 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 10 | `compass-icon-minerals-32.png` |
| compass | main, live on GitHub Pages | `site/index.html` | 11 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 12 | `compass-icon-minerals-180.png` |
| compass | main, live on GitHub Pages | `site/index.html` | 120 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 166 | `compass-icon-minerals.svg` |
| compass | main, live on GitHub Pages | `site/index.html` | 180 | `sternbild-logo.svg` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 9 | `astrolabe-icon-minerals-32.png` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 10 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 11 | `astrolabe-icon-minerals-180.png` |
| astrolabe | main, live on GitHub Pages | `site/404.html` | 79 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 10 | `astrolabe-icon-minerals-32.png` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 11 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 12 | `astrolabe-icon-minerals-180.png` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 147 | `astrolabe-icon-minerals.svg` |
| astrolabe | main, live on GitHub Pages | `site/index.html` | 330 | `sternbild-logo.svg` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `10` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `11` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `12` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `137` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `170` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `187` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `189` |
| alidade | main, local (no remote) | `HEAD` | site/index.html | `197` |
| atlas | main, local (private) | `HEAD` | web/src/components/site-frame.tsx | `7` |

## Kept as Local Files

Some files must stay local, because a build step reads them from the disk:

- Atlas keeps `quarto/theme/atlas-icon-minerals.svg` and `latex/atlas-icon-minerals.pdf` for its book build. These copies carry the current colors, but a change to the master does not reach them. Update them by hand after a change.
- The Caliper landing branch keeps `site/assets/caliper-icon-minerals-web.svg` and `site/assets/sternbild-logo-web.svg`. These are copies without SVG filters, because Safari draws the filters at a low resolution. This site does not publish such copies yet.

## Recheck

Run this command in each repository to list every reference to the base address:

```
git grep -n -I "ahmedkhan-gh.github.io/organization/assets/" -- . ':!node_modules'
```

The repositories are the Caliper worktrees under `~/.worktrees/caliper/`, `~/WebstormProjects/compass`, `~/RustroverProjects/astrolabe`, `~/WebstormProjects/alidade` and `~/PycharmProjects/atlas`.

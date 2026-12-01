# Sternbild Docs

This package provides the shared MkDocs theme, brand assets, roadmap generator, and documentation checks for Sternbild projects. Projects install one versioned Python package so they do not copy templates, stylesheets, scripts, and validation tools across repositories.

The package registers the `sternbild` MkDocs plugin and the `sternbild-docs` command line interface. Each project enables optional features such as the roadmap graph, candidates navigator, coverage ledger, icon, and accent color in `mkdocs.yml`.

## Installation

Install the package from the repository subdirectory with `pip` or `uv`:

```bash
uv pip install "sternbild-docs @ git+https://github.com/sternbild/organization.git@docs-v1.0.0#subdirectory=packages/sternbild-docs"
```

For local development inside a workspace checkout, install the package in editable mode:

```bash
uv pip install -e /path/to/organization/packages/sternbild-docs
```

## Plugin Configuration

Add `sternbild` to the `plugins` list in `mkdocs.yml`. The plugin places the shared theme ahead of Material for MkDocs and behind any project `custom_dir`. When a project declares a minimal `theme: {name: material}` block, the plugin sets Sternbild defaults for slate colors, local fonts, and navigation features.

```yaml
theme:
  name: material

plugins:
  - search
  - awesome-nav
  - sternbild:
      roadmap: roadmap/
      icon: assets/brand/astrolabe-icon-minerals.svg
      accent: "#4a5bac"
```

| Option | Type | Default | Behavior |
|---|---|---|---|
| `icon` | string | `null` | Sets `theme.logo` and `theme.favicon` if `mkdocs.yml` does not set them. Accepts `assets/brand/<file>`, a brand filename, or a project-relative path. |
| `accent` | string | `null` | Overrides `--sb-accent` and `--sb-accent-hover` across theme and roadmap stylesheets. Accepts a `#RGB` or `#RRGGBB` hex value or a preset name (`bronze`, `lapis`, `turquoise`, `malachite`, `cinnabar`, `amethyst`). |
| `roadmap` | string | `null` | Generates roadmap pillar pages, feature pages, `roadmap/graph.json`, and `roadmap.json` from the named YAML folder. |
| `candidates` | string | `null` | Generates optional candidate pages, `roadmap/candidates.json`, and candidate navigator assets. |
| `coverage` | string or boolean | `null` | Adds optional coverage ledger sections to feature pages. Pass `true` for `<roadmap>/coverage` or pass a folder path. |
| `contents` | boolean | `true` | Replaces `<!-- docs-tree -->` in `docs/contents.md` with a navigation tree. |
| `repo_url` | string | `null` | Sets the repository base URL for design document and issue links. Falls back to `repo_url` in `mkdocs.yml`. |
| `product_font` | string | `null` | Names the display face of the product name in the header. The values `atlas`, `alidade`, `astrolabe`, `compass`, and `caliper` show the name in Atlas Display, Alidade Display, Astrolabe Display, Compass Display, or Caliper Display with no letter spacing. Without a value, the name uses Sternbild Display with the house letter spacing. |

## Header Bar

The theme puts the shared Sternbild header bar above Material's header. The bar is the Web Component `<sternbild-bar variant="product">`, and the organization site serves its script at `https://ahmedkhan-gh.github.io/organization/shared/sternbild-bar.js`. Thus a change to the bar in the organization repository updates every Sternbild site, and the theme needs no release for it. The link inside the tag is the fallback for a page without JavaScript. The bar scrolls away with the page, and Material's header stays sticky. The theme's stylesheet is also served from the organization site (`/shared/sternbild-docs.css`) and loads after the packaged copy, so a style change reaches every docs site without a new release. Fonts load from the organization site's hosted assets. For a private site, set the plugin option `audience: internal`. The bar then shows an Internal label in place of Learn More and Join Org, because internal readers are not invited to join the organization.

## Product Header

Material's header follows the metrics of the shared product header on the Sternbild product sites. It is full width and 60 px tall with a 1 px rule and 32 px side padding. The product mark is 32 px square, and the product name shows in capitals at 20 px. Search and the phone menu keep Material's own behavior. The option `product_font` sets the face of the name, as the `font` attribute does for `<sternbild-product-header>` on the product sites.

## Page Headings

A page with at least two H2 headings lists its headings under the H1 (`partials/sb-toc.html`), as a tree with chevrons at every width. An H2 with H3 headings has a chevron that opens or closes them in place, and an H2 without H3 headings is a plain link. Each branch starts closed, because no heading is current when a page opens. The list uses the markup classes of Material's navigation macro, and its styles apply only to the list, so the header and the sidebar keep Material's own look. The list is not Material's table of contents component. The features `navigation.tracking` and `toc.follow` work only through that component, and the plugin leaves them out of the default features.

## Roadmap Navigation

The plugin generates the roadmap pillar pages and the candidate pages, and the project lists them in hand-written `.nav.yml` files. The file `docs/roadmap/.nav.yml` lists the roadmap index page and each pillar page. The file `docs/roadmap/candidates/.nav.yml` lists the candidates index page and each candidate page in the roadmap pillar order. The root `.nav.yml` gives the candidates folder its own section, for example `- Candidates: roadmap/candidates`. Then a candidate page shows the sidebar as a roadmap pillar page does, and both index pages keep their full-width windows. The `check-roadmap` command reports a page that is not in its `.nav.yml` file, and candidate pages in a different order.

## Brand Assets

Canonical brand files stay in `sternbild_docs/assets/brand/`. The plugin exposes them to MkDocs at build time and does not duplicate files inside the package or across repositories.

| Source Path in Package | Built Site Path | Contents |
|---|---|---|
| `assets/brand/*.svg` | `assets/brand/<filename>` | The logo, the seal, the lockup, the wordmark, the application Minerals marks, the research marks and the placeholder hexagon. |
| `assets/brand/fonts/*` | `assets/fonts/<filename>` | `SternbildDisplay-Regular.otf` and `SternbildDisplay-Regular.woff2` (with identical `SternbildDisplay-Bold` compatibility copies), `AtlasDisplay-Regular.{otf,woff2}`, `AlidadeDisplay-Regular.{otf,woff2}`, `AstrolabeDisplay-Regular.{otf,woff2}`, `CompassDisplay-Regular.{otf,woff2}`, and `CaliperDisplay-Regular.{otf,woff2}` with their copyright notices, `IBMPlexSansCondensed-Regular.ttf`, `SourceCodePro-Regular.ttf`, and OFL license texts. |

## Command Line Interface

The `sternbild-docs` command checks documentation headings, validates roadmap registries, and writes generated roadmap files outside MkDocs.

| Command | Purpose |
|---|---|
| `sternbild-docs check-headings [PATH ...]` | Checks H1, H2, and H3 Markdown headings against the Title Case rule. Defaults to `docs/`. Supports `--root`, `--list`, and `--extra-words`. |
| `sternbild-docs check-roadmap [--root DIR]` | Validates roadmap YAML schemas, ids, dependency graphs, docs links, `.nav.yml` entries for pillar and candidate pages, the order of candidate pages, privacy rules, and optional coverage or candidates folders. Supports `--strict-titles` and `--strict-core-scope`. |
| `sternbild-docs build-roadmap --out DIR` | Writes generated roadmap Markdown pages, `roadmap/graph.json`, and `roadmap.json` under the output folder. |

## Verification

Run the test suite with `pytest` from the package folder:

```bash
pytest
```

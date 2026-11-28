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

The default features are `navigation.indexes`, `content.code.copy` and `search.suggest`. The section Navigation Layout tells why they do not include `navigation.tabs`, `navigation.sections`, `navigation.prune`, `navigation.tracking` or `toc.follow`.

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
| `contents` | boolean | `true` | Replaces the `<!-- docs-tree -->` marker in a page with the full site navigation. The tree uses the markup, styles and toggles of the sidebar. |
| `repo_url` | string | `null` | Sets the repository base URL for design document and issue links. Falls back to `repo_url` in `mkdocs.yml`. |
| `wordmark` | string | first word of `site_name` | Names the product in the header title. Only this name uses Sternbild Display, and the rest of the site name, for example "Documentation", uses the text face. |

## Navigation Layout

The header and the navigation have one layout, with one breakpoint at 60em (960 px). The header always shows the product mark, the site title and search. The navigation is one tree that holds the whole site (`partials/sb-tree.html`). From 60em the tree is a fixed column on the left. Below 60em the same tree is a drawer under the header, and a menu button at the start of the header opens and closes it. Search also shrinks to its icon below 60em.

The tree comes from Material's own navigation macro, and it opens its branches in place at every width. A chevron opens or closes its section, and a section title opens the section index page when the section has one. The sections that hold the current page start open, and the other sections start closed. Thus a project leaves out these Material features, which change the navigation at some widths:

- `navigation.tabs`, which puts the top sections in the header on wide screens.
- `navigation.sections`, which makes fixed group headings of the top sections on wide screens.
- `navigation.prune`, which turns each closed section into a link to its first page.

A page with at least two H2 headings lists its headings under the H1 (`partials/sb-toc.html`), in the same tree format and at every width. An H2 with H3 headings has a chevron that opens or closes them, and an H2 without H3 headings is a plain link. Each branch starts closed, because no heading is current when a page opens. The list is not Material's table of contents component, and the features `navigation.tracking` and `toc.follow` work only through that component. Thus a project that sets its own feature list removes these five features from it.

## Contents Page

A project can give its docs one page with the full site navigation, for example `docs/contents.md` with the `<!-- docs-tree -->` marker under its title. The package `main.html` replaces the marker with a tree that Material's own navigation macro draws, the same macro that draws the sidebar. Thus the tree has the same look and the same behavior as the sidebar: a chevron opens or closes its section, and a section title opens the section index page. Each section starts closed. The page hides the navigation column, because the page shows the same tree, but the drawer still opens below 60em. A project that sets `extra.homepage` to this page makes the header logo open it.

## Roadmap Navigation

The plugin generates the roadmap pillar pages and the candidate pages, and the project lists them in hand-written `.nav.yml` files. The file `docs/roadmap/.nav.yml` lists the roadmap index page and each pillar page. The file `docs/roadmap/candidates/.nav.yml` lists the candidates index page and each candidate page in the roadmap pillar order. The root `.nav.yml` gives the candidates folder its own section, for example `- Candidates: roadmap/candidates`. Then a candidate page shows the sidebar as a roadmap pillar page does, and both index pages keep their full-width windows. The `check-roadmap` command reports a page that is not in its `.nav.yml` file, and candidate pages in a different order.

## Brand Assets

Canonical brand files stay in `sternbild_docs/assets/brand/`. The plugin exposes them to MkDocs at build time and does not duplicate files inside the package or across repositories.

| Source Path in Package | Built Site Path | Contents |
|---|---|---|
| `assets/brand/*.svg` | `assets/brand/<filename>` | The logo, the seal, the lockup, the wordmark, the application Minerals marks, the research marks and the placeholder hexagon. |
| `assets/brand/fonts/*` | `assets/fonts/<filename>` | `SternbildDisplay-Regular.otf`, `SternbildDisplay-Regular.woff2`, `SternbildDisplay-Bold.otf`, `SternbildDisplay-Bold.woff2`, `CaliperDisplay-Regular.otf` and `CaliperDisplay-Regular.woff2` with their copyright notice, `IBMPlexSansCondensed-Regular.ttf`, `SourceCodePro-Regular.ttf`, and OFL license texts. |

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

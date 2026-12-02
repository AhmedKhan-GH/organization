import { applications, projects, research, type Project, type ProjectKey } from "@/lib/projects";
import { hex, type ColorPath } from "@/lib/tokens";

/** A file in public/assets/ that the Assets page offers for download, with the label on its link. */
export type Download = { label: string; file: string };

/** A group of downloads under one heading, such as "Font" with one link per file. */
export type DownloadGroup = { kind: string; files: Download[] };

/** One drawing of the house: the logo, the seal, the lockup or the wordmark. */
export type LogoAsset = { name: string; file: string; use: string; wide?: boolean; downloads: DownloadGroup[] };

const svg = (file: string): DownloadGroup => ({ kind: "SVG", files: [{ label: "SVG", file }] });

export const logos: LogoAsset[] = [
  {
    name: "Logo",
    file: "sternbild-logo-web.svg",
    use: "The seal on its own shaded diamond with five faint beams. It is used at every size on screen, and as the tab and app icon.",
    downloads: [svg("sternbild-logo.svg")],
  },
  {
    name: "Seal",
    file: "sternbild-seal.svg",
    use: "The flat white drawing with no ground, for where it stands alone on the night ground.",
    downloads: [svg("sternbild-seal.svg")],
  },
  {
    name: "Lockup",
    file: "sternbild-lockup.svg",
    use: "The logo beside the name in Sternbild Display, for mastheads and footers.",
    wide: true,
    downloads: [svg("sternbild-lockup.svg")],
  },
  {
    name: "Wordmark",
    file: "sternbild-wordmark.svg",
    use: "The name alone in Sternbild Display, set as the title under the logo.",
    wide: true,
    downloads: [svg("sternbild-wordmark.svg")],
  },
  {
    name: "Atlas Wordmark",
    file: "atlas-wordmark.svg",
    use: "The Atlas name in Atlas Display, with its joined lockup, for Atlas book covers and pages.",
    wide: true,
    downloads: [svg("atlas-wordmark.svg")],
  },
  {
    name: "Alidade Wordmark",
    file: "alidade-wordmark.svg",
    use: "The Alidade name in Alidade Display, with its Overlap ligature, for Alidade pages and headers.",
    wide: true,
    downloads: [svg("alidade-wordmark.svg")],
  },
];

/** A mark's file without the query that refreshes caches, such as "atlas-icon-minerals.svg". */
const markFile = (project: Project) => project.mark.split("?")[0];

export type MarkAsset = { key: ProjectKey; project: Project; downloads: DownloadGroup[] };

/** Atlas leads the applications, as on the landing page. */
export const applicationMarks: MarkAsset[] = (["atlas", ...applications] as ProjectKey[]).map(key => {
  const project = projects[key];
  return { key, project, downloads: [svg(markFile(project))] };
});

export const researchMarks: MarkAsset[] = research.map(key => ({ key, project: projects[key], downloads: [svg(markFile(projects[key]))] }));

/** A display typeface, shown in its own face. `face` is the CSS class that sets it. */
export type Typeface = { family: string; style: string; face: string; sample: string; use: string; downloads: DownloadGroup[]; licence: string };

export const displayFaces: Typeface[] = [
  {
    family: "Sternbild Display",
    style: "Regular",
    face: "as-face-sternbild",
    sample: "STERNBILD",
    use: "Sets the Sternbild lockup and title wordmark, and the names of Sternbild and its research projects, always in capitals and always tracked.",
    downloads: [{ kind: "Font", files: [{ label: "OTF", file: "fonts/SternbildDisplay-Regular.otf" }, { label: "WOFF2", file: "fonts/SternbildDisplay-Regular.woff2" }] }],
    licence: "Sternbild's own typeface, with original outlines drawn in 2026.",
  },
  {
    family: "Atlas Display",
    style: "Regular, the Concord design",
    face: "as-face-atlas",
    sample: "ATLAS",
    use: "Atlas's own typeface. It sets the Atlas name, in capitals and with its joined wordmark ligature.",
    downloads: [
      {
        kind: "Font",
        files: [
          { label: "OTF", file: "fonts/AtlasDisplay-Regular.otf" },
          { label: "WOFF2", file: "fonts/AtlasDisplay-Regular.woff2" },
          { label: "Copyright", file: "fonts/COPYRIGHT-atlasdisplay.txt" },
        ],
      },
    ],
    licence: "Drawn by Sternbild for Atlas in 2026.",
  },
  {
    family: "Alidade Display",
    style: "Regular, the Fiducial design",
    face: "as-face-alidade",
    sample: "ALIDADE",
    use: "Alidade's own typeface. It sets the Alidade name, in capitals and with its own spacing.",
    downloads: [
      {
        kind: "Font",
        files: [
          { label: "OTF", file: "fonts/AlidadeDisplay-Regular.otf" },
          { label: "WOFF2", file: "fonts/AlidadeDisplay-Regular.woff2" },
          { label: "Copyright", file: "fonts/COPYRIGHT-alidadedisplay.txt" },
        ],
      },
    ],
    licence: "Drawn by Sternbild for Alidade in 2026.",
  },
  {
    family: "Astrolabe Display",
    style: "Regular, the Rete design",
    face: "as-face-astrolabe",
    sample: "ASTROLABE",
    use: "Astrolabe's own typeface. It sets the Astrolabe name, in capitals and with its own spacing.",
    downloads: [
      {
        kind: "Font",
        files: [
          { label: "OTF", file: "fonts/AstrolabeDisplay-Regular.otf" },
          { label: "WOFF2", file: "fonts/AstrolabeDisplay-Regular.woff2" },
          { label: "Copyright", file: "fonts/COPYRIGHT-astrolabedisplay.txt" },
        ],
      },
    ],
    licence: "Drawn by Sternbild for Astrolabe in 2026.",
  },
  {
    family: "Compass Display",
    style: "Regular, the Cardinal design",
    face: "as-face-compass",
    sample: "COMPASS",
    use: "Compass's own typeface. It sets the Compass name, in capitals and with its own spacing.",
    downloads: [
      {
        kind: "Font",
        files: [
          { label: "OTF", file: "fonts/CompassDisplay-Regular.otf" },
          { label: "WOFF2", file: "fonts/CompassDisplay-Regular.woff2" },
          { label: "Copyright", file: "fonts/COPYRIGHT-compassdisplay.txt" },
        ],
      },
    ],
    licence: "Drawn by Sternbild for Compass in 2026.",
  },
  {
    family: "Caliper Display",
    style: "Regular, the Meridian design",
    face: "as-face-caliper",
    sample: "CALIPER",
    use: "Caliper's own typeface. It sets the Caliper name, in capitals and with its own spacing.",
    downloads: [
      {
        kind: "Font",
        files: [
          { label: "OTF", file: "fonts/CaliperDisplay-Regular.otf" },
          { label: "WOFF2", file: "fonts/CaliperDisplay-Regular.woff2" },
          { label: "Copyright", file: "fonts/COPYRIGHT-caliperdisplay.txt" },
        ],
      },
    ],
    licence: "Drawn by Sternbild for Caliper in 2026.",
  },
];

/** The faces that set everything that is not a name. */
export const textFaces: Typeface[] = [
  {
    family: "IBM Plex Sans Condensed",
    style: "Regular",
    face: "as-face-text",
    sample: "Dedicated to advancing human values in the age of AI",
    use: "Sets everything that is not a name: headings, labels, navigation, numerals and running text.",
    downloads: [{ kind: "Font", files: [{ label: "TTF", file: "fonts/IBMPlexSansCondensed-Regular.ttf" }, { label: "Licence", file: "fonts/OFL-ibmplexsanscondensed.txt" }] }],
    licence: "SIL Open Font License 1.1.",
  },
  {
    family: "Source Code Pro",
    style: "Regular",
    face: "as-face-code",
    sample: "caliper.watch(model, optimizer)",
    use: "Sets literal code, data cells, identifiers and paths.",
    downloads: [{ kind: "Font", files: [{ label: "TTF", file: "fonts/SourceCodePro-Regular.ttf" }, { label: "Licence", file: "fonts/OFL-sourcecodepro.txt" }] }],
    licence: "SIL Open Font License 1.1.",
  },
];

/** The capitals and figures that every display face covers. */
export const glyphRows = ["ABCDEFGHIJKLM", "NOPQRSTUVWXYZ", "0123456789"];

/** The night palette, from the design tokens. */
const paletteNames = ["deep", "ground", "plate", "rule", "parchment", "secondary", "faint", "bronze"] as const;

export const palette = paletteNames.map(name => {
  const path = `palette.${name}` as ColorPath;
  return { name: name[0].toUpperCase() + name.slice(1), token: `--sb-palette-${name}`, hex: hex(path) };
});

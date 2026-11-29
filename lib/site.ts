/** The path the site is published under, set once in next.config.ts. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** The published URL of a file in public/assets/, such as a mark or a font. */
export const asset = (file: string) => `${basePath}/assets/${file}`;
/** The filter-free twin of an SVG asset, which the sync step writes for crisp display (see sync-brand-assets.mjs). */
export const web = (file: string) => file.replace(/\.svg(?=$|\?)/, "-web.svg");

/** The published URL of a page, such as "/" or "/design/". */
export const page = (path: string) => `${basePath}${path}`;

/** The browser-tab icons, on every page. */
export const favicons = [
  { url: asset("sternbild-32.png"), sizes: "32x32" },
  { url: asset("sternbild-logo.svg"), type: "image/svg+xml" },
];

export const github = "https://github.com/AhmedKhan-GH";
export const contact = "mailto:emailahmedebadkhan@gmail.com";

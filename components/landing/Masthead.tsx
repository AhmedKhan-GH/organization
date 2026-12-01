import { page } from "@/lib/site";

/**
 * The sticky masthead is the shared Sternbild header bar. Every Sternbild site loads the same script from this site,
 * and the organization pages load it from their own build. The link inside the tag is the fallback for a page without
 * JavaScript.
 */
export function Masthead() {
  return (
    <>
      {/* The script is synchronous on purpose: the bar must exist when the page first paints, or the page below shifts. */}
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src={page("/shared/sternbild-bar.js")} />
      <sternbild-bar sticky="">
        <a href={page("/#top")}>Sternbild</a>
      </sternbild-bar>
    </>
  );
}

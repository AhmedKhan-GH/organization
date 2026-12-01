import { AssetImage } from "@/components/AssetImage";
import { page } from "@/lib/site";

/**
 * The sticky masthead: the lockup at the left, the links at the right. The links name full paths, so they work from
 * every page and not only from the landing page.
 */
export function Masthead({ current }: { current?: "assets" }) {
  return (
    <header className="mast">
      <div className="wrap">
        <a className="brand" href={page("/#top")}>
          <AssetImage file="sternbild-lockup.svg" alt="Sternbild" />
        </a>
        <nav className="links" aria-label="Sternbild">
          <a href={page("/#apps")}>Apps</a>
          <a href={page("/#research")}>Research</a>
          <a href={page("/assets/")} aria-current={current === "assets" ? "page" : undefined}>Assets</a>
          <span className="is-disabled" role="link" aria-disabled="true" title="Opens soon">Newsletter</span>
          <span className="join is-disabled" role="link" aria-disabled="true" title="Opens soon">Join Org</span>
        </nav>
      </div>
    </header>
  );
}

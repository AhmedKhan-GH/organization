import { AssetImage } from "@/components/AssetImage";

/** The sticky masthead: the lockup at the left, the links at the right. */
export function Masthead() {
  return (
    <header className="mast">
      <div className="wrap">
        <a className="brand" href="#top">
          <AssetImage file="sternbild-lockup.svg" alt="Sternbild" />
        </a>
        <nav className="links" aria-label="Sternbild">
          <a href="#apps">Apps</a>
          <a href="#research">Research</a>
          <span className="is-disabled" role="link" aria-disabled="true" title="Opens soon">Newsletter</span>
          <span className="join is-disabled" role="link" aria-disabled="true" title="Opens soon">Join Org</span>
        </nav>
      </div>
    </header>
  );
}

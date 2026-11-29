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
        </nav>
      </div>
    </header>
  );
}

import { AssetImage } from "@/components/AssetImage";

/** The sticky masthead: the logo and name at the left, the links at the right. */
export function Masthead() {
  return (
    <header className="mast">
      <div className="wrap">
        <a className="brand" href="#top">
          <AssetImage file="sternbild-logo.svg" />
          <span>STERNBILD</span>
        </a>
        <nav className="links" aria-label="Sternbild">
          <a href="#apps">Applications</a>
          <a href="#research">Research</a>
        </nav>
      </div>
    </header>
  );
}

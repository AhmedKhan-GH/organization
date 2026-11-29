import { AssetImage } from "@/components/AssetImage";
import { web } from "@/lib/site";

/** The sticky masthead: the logo and name at the left, the links at the right. */
export function Masthead() {
  return (
    <header className="mast">
      <div className="wrap">
        <a className="brand" href="#top">
          <AssetImage file={web("sternbild-logo.svg")} />
          <span>STERNBILD</span>
        </a>
        <nav className="links" aria-label="Sternbild">
          <a href="#apps">Apps</a>
          <a href="#research">Research</a>
        </nav>
      </div>
    </header>
  );
}

import { AssetImage } from "@/components/AssetImage";
import { web } from "@/lib/site";

/**
 * The opening of an account page: the logo, the title, the introduction and the page's status. The subscription and
 * membership pages are placeholders until their live pages exist (see docs/asset-references.md), so each one states
 * plainly that it is not open yet.
 */
export function AccountHero({ title, status, children }: { title: string; status: string; children: React.ReactNode }) {
  return (
    <section className="ac-hero" aria-labelledby="ac-title">
      <AssetImage className="ac-hero-logo" file={web("sternbild-logo.svg")} alt="" width="1024" height="1024" />
      <h1 className="ac-title" id="ac-title">{title}</h1>
      <div className="ac-intro">{children}</div>
      <p className="ac-status">
        <span className="ac-chip">Opens Soon</span>
        <span>{status}</span>
      </p>
    </section>
  );
}

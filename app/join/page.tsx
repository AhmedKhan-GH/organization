import type { Metadata } from "next";
import { AssetImage } from "@/components/AssetImage";
import { Footer } from "@/components/landing/Footer";
import { Masthead } from "@/components/landing/Masthead";
import { asset, favicons } from "@/lib/site";
import "../landing.css";
import "../account.css";

const title = "Sternbild Membership";
const description = "Sternbild is a community of people dedicated to sharing ideas about artificial intelligence. Membership opens soon.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: "https://sternbild.org/assets/og.png" },
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

/*
 * A placeholder for the membership page at sternbild.org/join. The Sternbild bar links Join Org here until that page
 * exists (see docs/asset-references.md). Applications and the newsletter are not open yet, so Apply and Newsletter
 * are marked as links that open soon, as the bar marks its Newsletter.
 */
export default function Join() {
  return (
    <div id="site">
      <Masthead />
      <main id="top">
        <section className="ac-join" aria-labelledby="ac-join-title">
          <AssetImage className="ac-join-seal" file="sternbild-seal.svg" alt="" width="1000" height="1000" />
          <AssetImage className="ac-join-word" file="sternbild-wordmark.svg" alt="Sternbild" width="6230" height="716" />
          <h1 className="ac-join-title" id="ac-join-title">Membership</h1>
          <p className="ac-join-text">
            Sternbild is a community of people dedicated to sharing ideas about artificial intelligence: how it works,
            how to build with it and how it should serve people.
          </p>
          <p className="ac-join-note">Members also receive a discount on GPU hour credits.</p>
          <div className="ac-join-actions">
            <span className="ac-btn primary" role="link" aria-disabled="true" title="Opens soon">Apply</span>
            <span className="ac-btn quiet" role="link" aria-disabled="true" title="Opens soon">Newsletter</span>
          </div>
          <p className="ac-join-soon">Applications and the newsletter open soon.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import { AssetImage } from "@/components/AssetImage";
import { DisplayFace, LogoCard, MarkCard, TextFace } from "@/components/assets/Assets";
import { Footer } from "@/components/landing/Footer";
import { Masthead } from "@/components/landing/Masthead";
import { IndexSection } from "@/components/landing/ProjectList";
import { applicationMarks, displayFaces, logos, palette, researchMarks, textFaces } from "@/lib/brand";
import { asset, favicons, page, web } from "@/lib/site";
import "../landing.css";
import "./assets.css";

const description = "Sternbild's logo, wordmarks, marks and typefaces, with the master files to download.";

export const metadata: Metadata = {
  title: "Sternbild Assets",
  description,
  openGraph: { title: "Sternbild Assets", description, images: "https://sternbild.org/assets/og.png" },
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

/**
 * The Assets page is the brand guide in short: the house's drawings, every mark, the typefaces and the palette, each
 * with its master files. The design guide holds the full rules for colour, layout and interfaces.
 */
export default function Assets() {
  return (
    <div id="site">
      <Masthead current="assets" />
      <main id="top">
        <section className="as-hero" aria-label="The Sternbild logo and wordmark">
          <AssetImage className="as-hero-logo" file={web("sternbild-logo.svg")} alt="" width="1024" height="1024" />
          <AssetImage className="as-hero-word" file="sternbild-wordmark.svg" alt="Sternbild" width="6230" height="716" />
          <h1 className="as-title">Assets</h1>
          <p className="as-intro">
            The logo, the wordmarks, the marks of every application and research project, the typefaces and the palette,
            with the master files to download. The <a href={page("/design/")}>design guide</a> sets the full rules for
            colour, layout and interfaces.
          </p>
        </section>

        <IndexSection className="as-section" id="logo" label="Logo">
          <ul className="as-grid as-logos">
            {logos.map(logo => <LogoCard key={logo.name} logo={logo} />)}
          </ul>
        </IndexSection>

        <IndexSection className="as-section" id="application-marks" label="Application Marks">
          <p className="as-lead">Each application wears a square with 45° corner cuts, framed in its own Minerals colour. The PNG exports are square, at the sizes listed.</p>
          <ul className="as-grid as-marks as-apps">
            {applicationMarks.map(mark => <MarkCard key={mark.key} mark={mark} />)}
          </ul>
        </IndexSection>

        <IndexSection className="as-section" id="research-marks" label="Research Marks">
          <p className="as-lead">Each research project wears a hexagon with its points up and down, framed in parchment.</p>
          <ul className="as-grid as-marks">
            {researchMarks.map(mark => <MarkCard key={mark.key} mark={mark} />)}
          </ul>
        </IndexSection>

        <IndexSection className="as-section" id="typefaces" label="Typefaces">
          <p className="as-lead">The display faces set only names, in capitals. Every display face covers the 26 capitals and the ten figures.</p>
          <ul className="as-faces">
            {displayFaces.map(face => <DisplayFace key={face.face} face={face} />)}
            {textFaces.map(face => <TextFace key={face.face} face={face} />)}
          </ul>
        </IndexSection>

        <IndexSection className="as-section" id="colour" label="Colour">
          <p className="as-lead">The night palette. Every page sets its ground in Deep and its text in Parchment, with Bronze as the one accent.</p>
          <ul className="as-palette">
            {palette.map(swatch => (
              <li key={swatch.name}>
                <span className="as-swatch" style={{ background: swatch.hex }} />
                <span className="as-swatch-name">{swatch.name}</span>
                <code className="as-swatch-hex">{swatch.hex}</code>
              </li>
            ))}
          </ul>
        </IndexSection>
      </main>
      <Footer />
    </div>
  );
}

import { Section } from "../Section";
import { Spec } from "../Spec";

/** The type scale: each size's token, how it is set, and a sample. */
const ladder = [
  { token: "hero", meta: "Display, 40 to 84 px with the window, tracked 0.3 em", sample: "display s-hero", text: "Sternbild" },
  { token: "heading-l", meta: "Display 28 px, tracked 0.22 em", sample: "display s-heading-l", text: "Alioth" },
  { token: "heading", meta: "Text 24/1.2, tracked 0.06 em", sample: "heading s-heading", text: "Typography" },
  { token: "name", meta: "Display 19 px, tracked 0.22 em", sample: "display s-name", text: "Polaris" },
  { token: "label", meta: "Text 13 px, tracked 0.26 em", sample: "heading s-label", text: "Applications" },
  { token: "label", use: ", navigation", meta: "Text 13 px, tracked 0.18 em", sample: "heading s-nav", text: "Research" },
  { token: "body", meta: "Plex 17/1.65", sample: "s-body", text: "Every value on this page comes from one file of design tokens." },
  { token: "desc", meta: "Plex 16/1.55, secondary", sample: "s-desc", text: "Ontology-driven business systems, and the security to protect their data at scale." },
  { token: "small", meta: "Plex 15/1.35, faint", sample: "s-small", text: "Semiconductor Research" },
  { token: "caption", meta: "Plex 14 px, faint", sample: "s-caption", text: "Keep clear space of at least half the diamond's width on every side." },
  { token: "label-s", meta: "Plex 12 px capitals, tracked 0.08 em", sample: "s-label-s", text: "Contrast on ground" },
];

export function TypographySection() {
  return (
    <Section id="type">
      <p>Sternbild uses Sternbild Display in one weight, five application wordmark faces (Atlas Display, Alidade Display, Astrolabe Display, Compass Display, and Caliper Display), and one text face. Sternbild Display sets the Sternbild lockup, the title wordmark, and the names of Sternbild and its research projects. Each application sets its name and landing title in its own display face, in capitals and with its own spacing. IBM Plex Sans Condensed sets everything else, including every heading, page title, label, navigation link, and numeral. Hierarchy comes from size, colour, case, and tracking, never from bold or italic.</p>

      <h3>Sternbild Display</h3>
      <p className="glyphs display">ABCDEFGHIJKLM NOPQRSTUVWXYZ<br />0123456789 . , : ; · – - ’ &apos; ? !</p>
      <Spec
        rows={[
          ["Role", "The Sternbild lockup and title wordmark, and the names of Sternbild and its research projects, beside their marks and as the imprint. Never an ordinary heading, a label, navigation, a numeral or running text."],
          ["Coverage", "48 characters: the 26 capitals, the ten figures, the space and eleven marks of punctuation. It has no lowercase, no slash, no number sign and no ampersand, so it is always set in capitals and never given identifiers."],
          ["Figures", "The figures are tabular, so they align in columns."],
          ["Tracking", "Always tracked: 0.3 em for STERNBILD on the website, 0.22 em for project names, 0.1 em for an application's wordmark."],
          ["Applications", "The wordmark only, never below 16 px."],
          ["File", <><code>assets/fonts/SternbildDisplay-Regular.woff2</code> and <code>assets/fonts/SternbildDisplay-Regular.otf</code>, version 1.000</>],
          ["Licence", "Sternbild's own typeface, with original outlines drawn in 2026. No licence file accompanies it yet."],
        ]}
      />

      <h3>Atlas Display</h3>
      <p className="glyphs atlas-display"><span className="ligature">ATLAS</span><br />ABCDEFGHIJKLM NOPQRSTUVWXYZ<br />0123456789 . , - &amp; / ·</p>
      <Spec
        rows={[
          ["Role", "Atlas's own display face, in the Concord design. It sets the Atlas name as a wordmark, in product and documentation headers, on the landing page, and beside its mark."],
          ["Coverage", "43 characters: the 26 capitals, the ten figures, the space and six marks (& , - . / ·), plus the joined ATLAS wordmark ligature. It has no lowercase, so it is always set in capitals."],
          ["Spacing", "Set at 0 tracking with OpenType GSUB common ligatures (liga) and GPOS kerning (kern) enabled. The GSUB liga feature joins the five letters of ATLAS into a connected wordmark. Shares the 1000-unit em and 700-unit cap height of Sternbild Display so inherited font sizes align across applications."],
          ["Applications", "The wordmark only, never below 16 px."],
          ["File", <><code>assets/fonts/AtlasDisplay-Regular.woff2</code> and <code>assets/fonts/AtlasDisplay-Regular.otf</code></>],
          ["Licence", <>Drawn by Sternbild for Atlas in 2026. The copyright notice is in <code>assets/fonts/COPYRIGHT-atlasdisplay.txt</code>.</>],
        ]}
      />

      <h3>Alidade Display</h3>
      <p className="glyphs alidade-display">ABCDEFGHIJKLM NOPQRSTUVWXYZ<br />0123456789 . , - &amp; / ·</p>
      <Spec
        rows={[
          ["Role", "Alidade's own display face, in the Fiducial design. It sets the Alidade name as a wordmark, in product and documentation headers, on the landing page, and beside its mark."],
          ["Coverage", "43 characters: the 26 capitals, the ten figures, the space and six marks (& , - . / ·). It has no lowercase, so it is always set in capitals."],
          ["Spacing", "Set at 0 tracking with OpenType GPOS kerning enabled. Shares the 1000-unit em and 700-unit cap height of Sternbild Display so inherited font sizes align across applications."],
          ["Applications", "The wordmark only, never below 16 px."],
          ["File", <><code>assets/fonts/AlidadeDisplay-Regular.woff2</code> and <code>assets/fonts/AlidadeDisplay-Regular.otf</code></>],
          ["Licence", <>Drawn by Sternbild for Alidade in 2026. The copyright notice is in <code>assets/fonts/COPYRIGHT-alidadedisplay.txt</code>.</>],
        ]}
      />

      <h3>Astrolabe Display</h3>
      <p className="glyphs astrolabe-display">ABCDEFGHIJKLM NOPQRSTUVWXYZ<br />0123456789 . , - &amp; / ·</p>
      <Spec
        rows={[
          ["Role", "Astrolabe's own display face, in the Rete design. It sets the Astrolabe name as a wordmark, in product and documentation headers, on the landing page, and beside its mark."],
          ["Coverage", "43 characters: the 26 capitals, the ten figures, the space and six marks (& , - . / ·). It has no lowercase, so it is always set in capitals."],
          ["Spacing", "Set at 0 tracking with OpenType GPOS kerning enabled. Shares the 1000-unit em and 700-unit cap height of Sternbild Display so inherited font sizes align across applications."],
          ["Applications", "The wordmark only, never below 16 px."],
          ["File", <><code>assets/fonts/AstrolabeDisplay-Regular.woff2</code> and <code>assets/fonts/AstrolabeDisplay-Regular.otf</code></>],
          ["Licence", <>Drawn by Sternbild for Astrolabe in 2026. The copyright notice is in <code>assets/fonts/COPYRIGHT-astrolabedisplay.txt</code>.</>],
        ]}
      />

      <h3>Compass Display</h3>
      <p className="glyphs compass-display">ABCDEFGHIJKLM NOPQRSTUVWXYZ<br />0123456789 . , - &amp; / ·</p>
      <Spec
        rows={[
          ["Role", "Compass's own display face, in the Cardinal design. It sets the Compass name as a wordmark, in product and documentation headers, on the landing page, and beside its mark."],
          ["Coverage", "43 characters: the 26 capitals, the ten figures, the space and six marks (& , - . / ·). It has no lowercase, so it is always set in capitals."],
          ["Spacing", "Set at 0 tracking with OpenType GPOS kerning enabled. Shares the 1000-unit em and 700-unit cap height of Sternbild Display so inherited font sizes align across applications."],
          ["Applications", "The wordmark only, never below 16 px."],
          ["File", <><code>assets/fonts/CompassDisplay-Regular.woff2</code> and <code>assets/fonts/CompassDisplay-Regular.otf</code></>],
          ["Licence", <>Drawn by Sternbild for Compass in 2026. The copyright notice is in <code>assets/fonts/COPYRIGHT-compassdisplay.txt</code>.</>],
        ]}
      />

      <h3>Caliper Display</h3>
      <p className="glyphs caliper-display">ABCDEFGHIJKLM NOPQRSTUVWXYZ<br />0123456789 . , - &amp; / ·</p>
      <Spec
        rows={[
          ["Role", "Caliper's own display face, in the Meridian design. It sets the Caliper name as a wordmark, in product and documentation headers, on the landing page, and beside its mark."],
          ["Coverage", "43 characters: the 26 capitals, the ten figures, the space and six marks (& , - . / ·). It has no lowercase, so it is always set in capitals."],
          ["Spacing", "Set at 0 tracking with OpenType GPOS kerning enabled. Shares the 1000-unit em and 700-unit cap height of Sternbild Display so inherited font sizes align across applications."],
          ["Applications", "The wordmark only, never below 16 px."],
          ["File", <><code>assets/fonts/CaliperDisplay-Regular.woff2</code> and <code>assets/fonts/CaliperDisplay-Regular.otf</code></>],
          ["Licence", <>Drawn by Sternbild for Caliper in 2026. The copyright notice is in <code>assets/fonts/COPYRIGHT-caliperdisplay.txt</code>.</>],
        ]}
      />

      <h3>IBM Plex Sans Condensed</h3>
      <p className="glyphs text">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 → ↗ · × − –</p>
      <Spec
        rows={[
          ["Role", "Running text, descriptions, tables, labels and every word in an application's interface."],
          ["Figures", "Tabular by default, so columns of numbers align without a feature setting."],
          ["Capitals", "The face has no small capitals. Labels are set in capitals and tracked 0.08 em."],
          ["File", <><code>assets/fonts/IBMPlexSansCondensed-Regular.ttf</code>, version 1.3, Regular only</>],
          ["Licence", <>SIL Open Font License 1.1. Copyright © 2017 IBM Corp. with Reserved Font Name “Plex”. The licence is in <code>assets/fonts/OFL-ibmplexsanscondensed.txt</code>.</>],
        ]}
      />

      <h3>Code</h3>
      <p>Applications and documentation set literal code, data cells, identifiers and paths in Source Code Pro, under the SIL Open Font License 1.1. The font file is <code>assets/fonts/SourceCodePro-Regular.ttf</code> and its licence is in <code>assets/fonts/OFL-sourcecodepro.txt</code>.</p>

      <h3>Scale</h3>
      <ul className="ladder">
        {ladder.map(step => (
          <li key={step.sample}>
            <div className="meta">
              <code>{step.token}</code>
              {step.use}
              <br />
              {step.meta}
            </div>
            <div className={`sample ${step.sample}`}>{step.text}</div>
          </li>
        ))}
      </ul>
      <p>No text is smaller than 12&nbsp;px. In an application, Dear ImGui sizes a face by its full height rather than its em, so the application sizes in the tokens (15, 14 and 15 for the interface, small labels and code, 16 for the wordmark) correspond to about 11.5, 10.8 and 11.9&nbsp;CSS&nbsp;px.</p>
    </Section>
  );
}

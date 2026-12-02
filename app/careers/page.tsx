import type { Metadata } from "next";
import { Footer } from "@/components/landing/Footer";
import { Masthead } from "@/components/landing/Masthead";
import { asset, favicons, page } from "@/lib/site";
import "../landing.css";
import "./careers.css";

const title = "Sternbild Careers";
const description = "Research and engineering careers at Sternbild, an educational and research organization embedded in industry. No roles are open yet.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: "https://sternbild.org/assets/og.png" },
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

type Path = { title: string; lead: string; items: { name: string; text: string }[] };

/* The two career paths. No roles are open yet, so the page names no openings, terms or places. */
const paths: Path[] = [
  {
    title: "Research Careers",
    lead: "Professional researchers at Sternbild work in one of two places.",
    items: [
      { name: "Research Projects", text: "A researcher joins one of the research projects and works in its field." },
      { name: "Product Science", text: "A researcher maintains the scientific side of a Sternbild app: the methods and the science that the app is built on." },
    ],
  },
  {
    title: "Engineering Careers",
    lead: "Engineers at Sternbild work on the products and on the step from research to product.",
    items: [
      { name: "Product Engineering", text: "Engineers build the Sternbild apps." },
      { name: "Engineering R&D", text: "An engineering research and development division turns research into product." },
    ],
  },
];

export default function Careers() {
  return (
    <div id="site">
      <Masthead />
      <main id="top">
        <section className="cr-head" aria-labelledby="cr-title">
          <h1 className="cr-title" id="cr-title">Sternbild Careers</h1>
          <p className="cr-intro">
            Sternbild aims to be both an educational organization and a research organization, embedded in industry.
            Its careers follow two paths, research and engineering.
          </p>
          <p className="cr-status">
            <span className="cr-chip">No Open Roles</span>
            <span>No roles are open yet.</span>
          </p>
        </section>

        <section className="cr-paths" aria-label="Career paths">
          <div className="wrap">
            <ul className="cr-grid">
              {paths.map(path => (
                <li key={path.title} className="cr-path">
                  <h2>{path.title}</h2>
                  <p className="cr-lead">{path.lead}</p>
                  <dl className="cr-items">
                    {path.items.map(item => (
                      <div key={item.name}>
                        <dt>{item.name}</dt>
                        <dd>{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cr-follow" aria-labelledby="cr-follow-title">
          <h2 className="cr-follow-title" id="cr-follow-title">Follow the Work</h2>
          <p>Until roles open, you can follow the research projects or join the Sternbild community.</p>
          <div className="cr-actions">
            <a className="cr-btn" href={page("/research/")}>Research</a>
            <a className="cr-btn" href={page("/join/")}>Membership</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

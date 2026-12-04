import type { Metadata } from "next";
import { AssetImage } from "@/components/AssetImage";
import { Footer } from "@/components/landing/Footer";
import { Masthead } from "@/components/landing/Masthead";
import { entryId, nameClass, projects, research, type Project } from "@/lib/projects";
import { asset, favicons, web } from "@/lib/site";
import "../landing.css";
import "./research.css";

const title = "Sternbild Research";
const description = "Sternbild's nine research projects, from the foundations of artificial intelligence to logistics, semiconductors, robotics, biotechnology, cybersecurity, quantitative finance, literature and cognitive science.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: "https://sternbild.org/assets/og.png" },
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

/*
 * The research projects, each with its mark, its name, its field, its description and its blog address. The blog
 * domains show parked pages until each blog is published (checked on 2 December 2026), so the addresses are plain
 * text marked "Opens soon", as the bar marks its Newsletter. When a blog is live, make its address a link here and
 * remove the project's `link` in lib/projects.ts, which sends the landing page here (see docs/asset-references.md).
 */
function Entry({ project }: { project: Project }) {
  const host = project.href ? new URL(project.href).host : null;
  return (
    <li className="rs-entry" id={entryId(project)}>
      <AssetImage className="rs-mark" file={web(project.mark)} width="112" height="112" />
      <div className="rs-text">
        <h2 className={nameClass(project)}>{project.name}</h2>
        <span className="rs-role">{project.role}</span>
        <p className="rs-desc">{project.description}</p>
        {host ? (
          <span className="rs-url">
            <span role="link" aria-disabled="true" title="Opens soon">{host}</span>
            <span className="rs-soon">Opens soon</span>
          </span>
        ) : null}
      </div>
    </li>
  );
}

export default function Research() {
  return (
    <div id="site">
      <Masthead />
      <main id="top">
        <section className="rs-head" aria-labelledby="rs-title">
          <h1 className="rs-title" id="rs-title">Sternbild Research</h1>
          <p className="rs-intro">
            Sternbild has nine research projects. Alioth works on the foundations of artificial intelligence, and the
            other eight cover logistics, semiconductors, robotics, biotechnology, cybersecurity, quantitative finance,
            literature and cognitive science. Blogs for the projects open soon.
          </p>
        </section>
        <section className="rs-projects" aria-label="Research projects">
          <div className="wrap">
            <ul className="rs-grid">
              {research.map(key => <Entry key={key} project={projects[key]} />)}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

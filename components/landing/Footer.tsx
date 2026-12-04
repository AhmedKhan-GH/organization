import { AssetImage } from "@/components/AssetImage";
import { CopyrightNotice } from "@/components/CopyrightNotice";
import { applications, entryId, projects, research } from "@/lib/projects";
import { page } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div className="house">
            <AssetImage file="sternbild-lockup.svg" alt="Sternbild" />
            <span className="house-url">sternbild.org · sternbild.ai</span>
          </div>
          <div className="cols">
            <div>
              <span className="col-h">Apps</span>
              {applications.map(key => {
                const project = projects[key];
                return <a key={key} href={project.link ?? project.href}>{project.name}</a>;
              })}
            </div>
            <div className="col-research">
              <span className="col-h">Research</span>
              {research.map(key => <a key={key} href={page(`/research/#${entryId(projects[key])}`)}>{projects[key].name}</a>)}
            </div>
            <div>
              <span className="col-h">Brand</span>
              <a href={page("/assets/")}>Assets</a>
              <a href={page("/design/")}>Design Guide</a>
            </div>
          </div>
        </div>
        <div className="colophon"><CopyrightNotice /></div>
      </div>
    </footer>
  );
}

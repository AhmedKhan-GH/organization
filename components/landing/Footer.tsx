import { AssetImage } from "@/components/AssetImage";
import { applications, projects } from "@/lib/projects";
import { contact, github } from "@/lib/site";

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
                return <a key={key} href={project.href}>{project.name}</a>;
              })}
            </div>
            <div>
              <span className="col-h">Sternbild</span>
              <a href={github}>GitHub ↗</a>
              <a href={contact}>Contact</a>
            </div>
          </div>
        </div>
        <div className="colophon">© 2026 Ahmed Khan</div>
      </div>
    </footer>
  );
}

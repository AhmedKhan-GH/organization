import { AssetImage } from "@/components/AssetImage";
import { web } from "@/lib/site";
import { entryId, nameClass, type Project } from "@/lib/projects";

/** One ruled section of the page, with its bronze label. */
export function IndexSection({ id, className, label, children }: { id: string; className: string; label: string; children: React.ReactNode }) {
  return (
    <section className={className} id={id}>
      <div className="wrap">
        <div className="label">
          <span className="eyebrow">{label}</span>
        </div>
        {children}
      </div>
    </section>
  );
}

function Entry({ project, size, kicker }: { project: Project; size: string; kicker?: string }) {
  // The arrow marks a link that leaves this site. A research project links to its entry on the Research page for now.
  const external = (project.link ?? project.href)?.startsWith("http");
  return (
    <>
      <AssetImage file={web(project.mark)} width={size} height={size} />
      {kicker ? <span className="kicker">{kicker}</span> : null}
      <span className={nameClass(project)}>{project.name}</span>
      <span className="role">{project.role}</span>
      <span className="desc">{project.description}</span>
      {project.href ? <span className="url">{new URL(project.href).host}{external ? " ↗" : ""}</span> : null}
    </>
  );
}

/** The entry, as a link to the project's own site when it has one; the whole entry is the link. */
function Linked({ project, size, kicker }: { project: Project; size: string; kicker?: string }) {
  const target = project.link ?? project.href;
  return target ? (
    <a className="card" href={target}>
      <Entry project={project} size={size} kicker={kicker} />
    </a>
  ) : (
    <Entry project={project} size={size} kicker={kicker} />
  );
}

/**
 * The lead projects on their own row, a single lead across it or two leads side by side, then the others side by side.
 * Each entry shows the mark, the name and the subtitle under it; `kicker` adds a label above the name, which the
 * applications leave out.
 */
export function ProjectList({ lead, rest, kicker }: { lead: Project | Project[]; rest: Project[]; kicker?: string }) {
  const leads = Array.isArray(lead) ? lead : [lead];
  return (
    <ul className={leads.length > 1 ? "projects paired" : "projects"}>
      {leads.map(project => (
        <li key={project.name} className="lead" id={entryId(project)}>
          <Linked project={project} size="128" kicker={kicker} />
        </li>
      ))}
      {rest.map(project => (
        <li key={project.name} id={entryId(project)}>
          <Linked project={project} size="88" kicker={kicker} />
        </li>
      ))}
    </ul>
  );
}

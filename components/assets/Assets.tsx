import { AssetImage } from "@/components/AssetImage";
import type { DownloadGroup, LogoAsset, MarkAsset, Typeface } from "@/lib/brand";
import { glyphRows } from "@/lib/brand";
import { nameClass } from "@/lib/projects";
import { asset, web } from "@/lib/site";

/** The download links of one asset: a label for each kind, then one link per file. */
export function Downloads({ groups }: { groups: DownloadGroup[] }) {
  return (
    <div className="as-dl">
      {groups.map(group => (
        <span className="as-dl-group" key={group.kind}>
          {group.files.length > 1 || group.files[0].label !== group.kind ? <span className="as-dl-kind">{group.kind}</span> : null}
          {group.files.map(file => (
            <a key={file.file} href={asset(file.file)} download>
              {file.label}
            </a>
          ))}
        </span>
      ))}
    </div>
  );
}

export function LogoCard({ logo }: { logo: LogoAsset }) {
  return (
    <li className={logo.wide ? "as-card as-wide" : "as-card"}>
      <div className="as-plate">
        <AssetImage file={logo.file} alt={`The Sternbild ${logo.name.toLowerCase()}`} />
      </div>
      <div className="as-meta">
        <h3 className="as-name">{logo.name}</h3>
        <p className="as-use">{logo.use}</p>
        <Downloads groups={logo.downloads} />
      </div>
    </li>
  );
}

/** A mark with the name it belongs to, set in that project's own face. */
export function MarkCard({ mark }: { mark: MarkAsset }) {
  return (
    <li className="as-card as-mark" id={`mark-${mark.key}`}>
      <div className="as-plate">
        <AssetImage file={web(mark.project.mark)} alt="" width="120" height="120" />
      </div>
      <div className="as-meta">
        <span className={nameClass(mark.project)}>{mark.project.name}</span>
        <span className="as-role">{mark.project.role}</span>
        <Downloads groups={mark.downloads} />
      </div>
    </li>
  );
}

/** A display face: its name, its use and files at the left, and a specimen set in the face itself at the right. */
export function DisplayFace({ face }: { face: Typeface }) {
  return (
    <li className="as-face">
      <div className="as-face-info">
        <h3 className="as-name">{face.family}</h3>
        <span className="as-style">{face.style}</span>
        <p className="as-use">{face.use}</p>
        <Downloads groups={face.downloads} />
        <p className="as-licence">{face.licence}</p>
      </div>
      <div className={`as-specimen ${face.face}`} aria-hidden="true">
        <span className="as-sample">{face.sample}</span>
        {glyphRows.map(row => (
          <span className="as-glyphs" key={row}>
            {row}
          </span>
        ))}
      </div>
    </li>
  );
}

export function TextFace({ face }: { face: Typeface }) {
  return (
    <li className="as-face as-face-small">
      <div className="as-face-info">
        <h3 className="as-name">{face.family}</h3>
        <span className="as-style">{face.style}</span>
        <p className="as-use">{face.use}</p>
        <Downloads groups={face.downloads} />
        <p className="as-licence">{face.licence}</p>
      </div>
      <div className={`as-specimen ${face.face}`}>
        <span className="as-sample">{face.sample}</span>
      </div>
    </li>
  );
}

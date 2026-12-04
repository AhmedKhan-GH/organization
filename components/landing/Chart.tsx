import type { CSSProperties } from "react";
import { AssetImage } from "@/components/AssetImage";
import { InlineScript } from "@/components/InlineScript";
import { asset, web } from "@/lib/site";
import { entryId, nameClass, projects, type Project } from "@/lib/projects";

/*
 * The two flows, drawn on the seal's own construction: five rays at 0, 18 and 36 degrees either side of the upright,
 * rising from one point on the horizon. Positions are in the drawing's units (2320 by 1120), so the HTML and the SVG
 * share one frame.
 *
 * The logo's five beams continue past its border, from each crown spike's base along its ray from (1160, 1171.15),
 * widening 0.05 per unit as inside the logo. Each beam is its own drawing, so that each breathes on its own layer as
 * the opening's beams do: the browser fades a finished picture rather than redrawing the glow.
 */
const beams = [
  { cycle: "13.2s", phase: "-7.1s", points: "1129.1,1131.2 92.6,-155.0 228.5,-253.9 1131.6,1129.4", from: ["1056.4", "1028.5"], to: ["349.5", "55.8"] },
  { cycle: "9.6s", phase: "-3.3s", points: "1145.3,1130.9 557.1,-412.7 716.7,-464.7 1148.1,1129.9", from: ["1099.6", "985.4"], to: ["800.6", "65.3"] },
  { cycle: "11.7s", phase: "-9.2s", points: "1158.5,1130.4 1076.0,-519.5 1243.9,-519.5 1161.5,1130.4", from: ["1160.0", "949.0"], to: ["1160.0", "73.3"] },
  { cycle: "14s", phase: "-1.4s", points: "1171.8,1129.9 1603.2,-464.7 1763.0,-412.7 1174.6,1130.9", from: ["1220.3", "985.4"], to: ["1519.3", "65.3"] },
  { cycle: "8.8s", phase: "-4.8s", points: "1188.4,1129.4 2091.4,-253.9 2227.3,-155.0 1190.8,1131.2", from: ["1263.5", "1028.5"], to: ["1970.4", "55.8"] },
];

/** One place on the drawing: a mark with its kicker, name and role, at (x, y) in percent of the drawing. The
 * kicker is "App" for the applications and "Project" for the research projects. Each place links to the project's
 * entry in the lists below, and the entry links on to the project's own site. */
function ChartNode({ project, className, x, y, step = "Project" }: { project: Project; className: string; x: string; y: string; step?: string }) {
  const style = { "--x": x, "--y": y } as CSSProperties;
  return (
    <a className={`node ${className}`} href={`#${entryId(project)}`} style={style}>
      <AssetImage file={web(project.mark)} width="120" height="120" />
      <span className="text">
        <span className="step">{step}</span>
        <span className={nameClass(project)}>{project.name}</span>
        {project.href && <span className="url">{new URL(project.href).host}</span>}
        <span className="role">{project.role}</span>
      </span>
    </a>
  );
}

/**
 * The subtitle runs as wide as the wordmark above it: its size is set from the wordmark's width on initial execution,
 * on load, once the fonts are in, and on resize.
 */
const fitMission = `
  (() => {
    const h = document.querySelector('.title-block h1'), m = document.querySelector('.title-block .mission');
    if (!h || !m) return;
    const width = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
    const fit = () => {
      m.style.fontSize = '';
      const target = h.getBoundingClientRect().width;
      const base = parseFloat(getComputedStyle(m).fontSize), now = width(m);
      if (target > 0 && now > 0) m.style.fontSize = (base * target / now).toFixed(2) + 'px';
    };
    fit(); document.fonts && document.fonts.ready.then(fit); addEventListener('load', fit); addEventListener('resize', fit);
  })();
`;

/** The first screen: the drawing of the applications and research projects about the logo, then the name. */
export function Chart() {
  return (
    <section className="chart" aria-label="Atlas then Sundial then Alioth, Alidade then Astrolabe, Compass then Caliper, and the research projects">
      <div className="sky">
        {beams.map((beam, i) => (
          <svg key={i} className="beam" viewBox="0 0 2320 1120" aria-hidden="true" style={{ "--beam-cycle": beam.cycle, "--beam-phase": beam.phase } as CSSProperties}>
            <polygon points={beam.points} fill={`url(#beam${i})`} filter="url(#beam-light)" />
          </svg>
        ))}
        <svg viewBox="0 0 2320 1120" aria-hidden="true">
          <defs>
            {beams.map((beam, i) => (
              <linearGradient key={i} id={`beam${i}`} gradientUnits="userSpaceOnUse" x1={beam.from[0]} y1={beam.from[1]} x2={beam.to[0]} y2={beam.to[1]}>
                <stop offset="0" stopColor="#e9f0ff" stopOpacity=".12" />
                <stop offset=".5" stopColor="#e9f0ff" stopOpacity=".092" />
                <stop offset="1" stopColor="#e9f0ff" stopOpacity=".055" />
              </linearGradient>
            ))}
            <linearGradient id="horizon" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="2320" y2="0">
              <stop offset="0" stopColor="#6a655a" stopOpacity=".55" />
              <stop offset=".5" stopColor="#6a655a" />
              <stop offset="1" stopColor="#6a655a" stopOpacity=".55" />
            </linearGradient>
            {/* The beams' light: softened edges, and a faint wider glow of the same light around them. */}
            <filter id="beam-light" filterUnits="userSpaceOnUse" x="-60" y="-180" width="2440" height="1380" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="soft" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="wide" />
              <feComponentTransfer in="wide" result="glow">
                <feFuncA type="linear" slope=".85" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="soft" />
              </feMerge>
            </filter>
            {/* A faint glow of the beams' light around the logo. */}
            <filter id="seal-glow" x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="16" result="soft" />
              <feFlood floodColor="#fff6e8" floodOpacity=".2" />
              <feComposite in2="soft" operator="in" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker id="head" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto">
              <path className="flow-head" d="M0 0.5 L12 6 L0 11.5 Z" />
            </marker>
          </defs>
          {/* The horizon (dimming a little to either side), and four rings about the point, each a little fainter
              outwards: through the apps you learn in, the apps you work in, and the research projects across rings 2, 3
              and 4. On the upright, Atlas sits on the first ring, Sundial on the second and Alioth on the third. The
              first ring's radius of 320 leaves room for Atlas's label under its mark, clear of the seal. */}
          <g className="construction">
            <line x1="-400" y1="1060" x2="2720" y2="1060" stroke="url(#horizon)" />
            <path d="M 840 1060 A 320 320 0 0 1 1480 1060" strokeOpacity="1" />
            <path d="M 610 1060 A 550 550 0 0 1 1710 1060" strokeOpacity=".86" />
            <path d="M 330 1060 A 830 830 0 0 1 1990 1060" strokeOpacity=".72" />
            <path d="M 120 1060 A 1040 1040 0 0 1 2200 1060" strokeOpacity=".58" />
          </g>
          {/* The logo centred on the horizon: its rays' meeting point, (512, 851.1) in the logo file's 1024 units, is
              the beams' origin, so its crown spikes and stars lie along the five beams. At .328 it sits below the two
              lower apps. */}
          <image className="seal-glow" href={asset("sternbild-logo.svg")} x="992.2" y="892.25" width="335.5" height="335.5" filter="url(#seal-glow)" />
          {/* The glow above is soft by nature; the seal itself is drawn again on top from the filter-free copy, so it stays crisp. */}
          <image className="seal-base" href={asset(web("sternbild-logo.svg"))} x="992.2" y="892.25" width="335.5" height="335.5" />
        </svg>

        {/* Ring 3: Alioth on the upright, Quasar/Nebula on the 18-degree rays, Polaris/Orion on the 36-degree rays, and
            Cygnus/Enceladus at 68 degrees either side of the upright, clear of Astrolabe/Caliper above and Parallax/Comet below. */}
        <ChartNode project={projects.alioth} className="r south lead" x="50.000%" y="20.536%" />
        <ChartNode project={projects.quasar} className="r west" x="37.546%" y="25.171%" />
        <ChartNode project={projects.nebula} className="r east" x="62.454%" y="25.171%" />
        <ChartNode project={projects.polaris} className="r west" x="26.758%" y="38.304%" />
        <ChartNode project={projects.orion} className="r east" x="73.242%" y="38.304%" />
        <ChartNode project={projects.cygnus} className="r west" x="16.829%" y="66.882%" />
        <ChartNode project={projects.enceladus} className="r east" x="83.171%" y="66.882%" />

        {/* Ring 4: Omega/Aurora on the 18-degree rays, Pulsar/Phoenix on the 36-degree rays, Solstice/Equinox at 57 degrees,
            and Mira/Eridanus at 80 degrees with labels beneath their marks, clear of Cygnus/Enceladus above and the horizon below. */}
        <ChartNode project={projects.omega} className="r west" x="34.747%" y="7.326%" />
        <ChartNode project={projects.aurora} className="r east" x="65.253%" y="7.326%" />
        <ChartNode project={projects.pulsar} className="r west" x="21.425%" y="23.097%" />
        <ChartNode project={projects.phoenix} className="r east" x="78.575%" y="23.097%" />
        <ChartNode project={projects.solstice} className="r west" x="12.404%" y="44.069%" />
        <ChartNode project={projects.equinox} className="r east" x="87.596%" y="44.069%" />
        <ChartNode project={projects.mira} className="r south" x="5.853%" y="78.518%" />
        <ChartNode project={projects.eridanus} className="r south" x="94.147%" y="78.518%" />

        {/* Ring 2 research: Perseus on the 18-degree ray to the right, Eclipse mirroring it on the left, and Parallax/Comet at 80 degrees. */}
        <ChartNode project={projects.perseus} className="r east rise" x="58.720%" y="48.978%" />
        <ChartNode project={projects.eclipse} className="r west rise" x="41.280%" y="48.978%" />
        <ChartNode project={projects.parallax} className="r west" x="26.653%" y="86.115%" />
        <ChartNode project={projects.comet} className="r east" x="73.347%" y="86.115%" />

        {/* The upright runs from reading to writing to research: Atlas, where you read, on the first ring; Sundial, where
            you write, on the second; and Alioth, the frontier of intelligence, on the third. */}
        <ChartNode project={projects.atlas} step="App" className="south" x="50.000%" y="66.071%" />
        <ChartNode project={projects.sundial} step="App" className="south" x="50.000%" y="45.536%" />

        <div className="group">
          <ChartNode project={projects.alidade} step="App" className="west learn" x="39.785%" y="75.444%" />
          <ChartNode project={projects.astrolabe} step="App" className="west work" x="33.886%" y="58.624%" />
        </div>

        <div className="group">
          <ChartNode project={projects.compass} step="App" className="east learn" x="60.215%" y="75.444%" />
          <ChartNode project={projects.caliper} step="App" className="east work" x="66.114%" y="58.624%" />
        </div>
      </div>
      <div className="title-block">
        <div className="title-row">
          <span className="flank">sternbild.org</span>
          <h1>
            <AssetImage className="title-glow" file="sternbild-wordmark.svg" aria-hidden="true" width="6230" height="716" />
            <AssetImage className="title-ink" file="sternbild-wordmark.svg" alt="Sternbild" width="6230" height="716" />
          </h1>
          <span className="flank">sternbild.ai</span>
        </div>
        <p className="mission" suppressHydrationWarning>Dedicated to advancing human values in the age of AI</p>
        <InlineScript code={fitMission} />
      </div>
    </section>
  );
}

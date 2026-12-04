import { page } from "@/lib/site";

/** Application wordmark display faces, keyed by project key. */
export const productFonts = {
  atlas: { family: "Atlas Display", file: "AtlasDisplay-Regular.woff2" },
  alidade: { family: "Alidade Display", file: "AlidadeDisplay-Regular.woff2" },
  astrolabe: { family: "Astrolabe Display", file: "AstrolabeDisplay-Regular.woff2" },
  compass: { family: "Compass Display", file: "CompassDisplay-Regular.woff2" },
  caliper: { family: "Caliper Display", file: "CaliperDisplay-Regular.woff2" },
  sundial: { family: "Sundial Display", file: "SundialDisplay-Regular.woff2" },
} as const;

export type ProductFont = keyof typeof productFonts;

/** The applications and research projects, as the landing page names and describes them. */
export type Project = {
  name: string;
  role: string;
  /** The mark's file in public/assets/, with the query that refreshes caches when the drawing changes. */
  mark: string;
  description: string;
  /** The project's own site: the applications' product sites and the research projects' blogs. */
  href?: string;
  /**
   * Where the project's links go for now, until its own domain serves its site: an application's GitHub Pages site, or
   * a research project's entry on the Research page (see docs/asset-references.md).
   */
  link?: string;
  /** The project's own display face for its name, for a project that has one. Other names use Sternbild Display. */
  font?: ProductFont;
};

const all = {
  atlas: {
    name: "Atlas",
    role: "Open Knowledge Ecosystem",
    mark: "atlas-icon-minerals.svg?v=20261129",
    description: "The central knowledge base for the organization, exhaustively exploring a broad range of curated subjects and resources.",
    href: "https://atlasknowledge.io/",
    link: "https://ahmedkhan-gh.github.io/atlas/",
    font: "atlas",
  },
  alidade: {
    name: "Alidade",
    role: "Intensive Learning Platform",
    mark: "alidade-icon-minerals.svg?v=20261129",
    description: "Learn any subject, at any depth. Lessons adapt to your understanding in real time.",
    href: "https://alidadelearning.io/",
    link: "https://ahmedkhan-gh.github.io/alidade/",
    font: "alidade",
  },
  astrolabe: {
    name: "Astrolabe",
    role: "AI Productivity Framework",
    mark: "astrolabe-icon-minerals.svg?v=20261129",
    description: "One app for specialized work. Move between your tools, with agents where you choose.",
    href: "https://astrolabeapp.ai/",
    link: "https://ahmedkhan-gh.github.io/astrolabe/",
    font: "astrolabe",
  },
  compass: {
    name: "Compass",
    role: "Iterative Practice Platform",
    mark: "compass-icon-minerals.svg?v=20261129",
    description: "Practice technical skills from the absolute basics. Understand first, then accelerate.",
    href: "https://compasspractice.io/",
    link: "https://ahmedkhan-gh.github.io/compass/",
    font: "compass",
  },
  caliper: {
    name: "Caliper",
    role: "ML Visualization Framework",
    mark: "caliper-icon-minerals.svg?v=20261129",
    description: "A native app for interpretability. Observe models directly from the GPU in real time.",
    href: "https://caliperapp.ai/",
    link: "https://ahmedkhan-gh.github.io/caliper/",
    font: "caliper",
  },
  sundial: {
    name: "Sundial",
    role: "Digital Literature Studio",
    mark: "sundial-icon-minerals.svg?v=20261203",
    description: "A quiet studio for drafting beautiful prose, with no AI between you and the page.",
    link: "https://ahmedkhan-gh.github.io/sundial/",
    font: "sundial",
  },
  alioth: {
    name: "Alioth",
    link: page("/research/#alioth"),
    href: "https://projectalioth.blog/",
    role: "Artificial Intelligence Research",
    mark: "alioth-icon.svg?v=20261201",
    description: "Foundational work on how models learn, what they represent inside, how to align them, and how to run them efficiently.",
  },
  polaris: {
    name: "Polaris",
    link: page("/research/#polaris"),
    href: "https://projectpolaris.blog/",
    role: "Operations Research",
    mark: "polaris-icon.svg?v=20261114",
    description: "The inner workings of business: logistics, supply chains, planning and decisions, and the security to protect their data.",
  },
  nebula: {
    name: "Nebula",
    link: page("/research/#nebula"),
    href: "https://projectnebula.blog/",
    role: "Biotech Research",
    mark: "nebula-icon.svg?v=20261204",
    description: "Machine learning applied to biotechnology.",
  },
  orion: {
    name: "Orion",
    link: page("/research/#orion"),
    href: "https://projectorion.blog/",
    role: "Robotics Research",
    mark: "orion-icon.svg?v=20261107",
    description: "Machine learning applied to robotics.",
  },
  eclipse: {
    name: "Eclipse",
    link: page("/research/#eclipse"),
    href: "https://projecteclipse.blog/",
    role: "Cybersecurity Research",
    mark: "eclipse-icon.svg?v=20261202",
    description: "Networks, cryptography, and agentic attack and defense.",
  },
  quasar: {
    name: "Quasar",
    link: page("/research/#quasar"),
    href: "https://projectquasar.blog/",
    role: "Quantitative Research",
    mark: "quasar-icon.svg?v=20261107t",
    description: "The mathematics of physics applied to trading, from random walks to how orders move prices.",
  },
  perseus: {
    name: "Perseus",
    link: page("/research/#perseus"),
    role: "Software Research",
    mark: "placeholder-hexagon.svg",
    description: "Systems, languages, compilers and the engineering of reliable software.",
  },
  parallax: {
    name: "Parallax",
    link: page("/research/#parallax"),
    role: "Literary Research",
    mark: "parallax-icon.svg?v=20261204b",
    description: "The great books of fiction, poetry, philosophy and history, read as one conversation, and research into clear thought and writing.",
  },
  comet: {
    name: "Comet",
    link: page("/research/#comet"),
    role: "Cognitive Research",
    mark: "comet-icon.svg?v=20261204",
    description: "The science of how people learn, remember and reason, applied to how Sternbild's learning apps teach.",
  },
  omega: {
    name: "Omega",
    link: page("/research/#omega"),
    role: "Mathematics Research",
    mark: "omega-icon.svg?v=20261204",
    description: "All of mathematics, from proof and structure to the theory of computation.",
  },
  aurora: {
    name: "Aurora",
    link: page("/research/#aurora"),
    role: "Aerospace Research",
    mark: "aurora-icon.svg?v=20261204",
    description: "Aircraft, spacecraft and satellites, up to data centres in orbit.",
  },
  pulsar: {
    name: "Pulsar",
    link: page("/research/#pulsar"),
    role: "Semiconductor Research",
    mark: "pulsar-icon.svg?v=20261204",
    description: "From first hardware programs to a full GPU for graphics and machine learning.",
  },
  phoenix: {
    name: "Phoenix",
    link: page("/research/#phoenix"),
    role: "Physics Research",
    mark: "placeholder-hexagon.svg",
    description: "Fundamental physics, quantum computing and astronomy.",
  },
  mira: {
    name: "Mira",
    link: page("/research/#mira"),
    role: "Molecular Research",
    mark: "placeholder-hexagon.svg",
    description: "Materials and chemistry, from single molecules to the matter technology is built from.",
  },
  eridanus: {
    name: "Eridanus",
    link: page("/research/#eridanus"),
    role: "Energy Research",
    mark: "placeholder-hexagon.svg",
    description: "Renewables, fusion, storage and grids, and the power behind compute.",
  },
  solstice: {
    name: "Solstice",
    link: page("/research/#solstice"),
    role: "Sociological Research",
    mark: "placeholder-hexagon.svg",
    description: "Societies studied through data, networks and models.",
  },
  equinox: {
    name: "Equinox",
    link: page("/research/#equinox"),
    role: "Economics Research",
    mark: "placeholder-hexagon.svg",
    description: "How economies, work and value change with AI, and the policy around them.",
  },
  cygnus: {
    name: "Cygnus",
    link: page("/research/#cygnus"),
    role: "Civil Research",
    mark: "placeholder-hexagon.svg",
    description: "Architecture, civil engineering and the infrastructure people build.",
  },
  enceladus: {
    name: "Enceladus",
    link: page("/research/#enceladus"),
    role: "Environmental Research",
    mark: "placeholder-hexagon.svg",
    description: "The environment, climate and earth systems, measured and modelled.",
  },
} satisfies Record<string, Project>;

export type ProjectKey = keyof typeof all;
export const projects: Record<ProjectKey, Project> = all;

/** The classes of the project's name: a project with its own display face sets its name in that face. */
export const nameClass = (project: Project) => (project.font ? `name font-${project.font}` : "name");

/** The id of the project's entry in the page's lists, which the drawing's marks link to. */
export const entryId = (project: Project) => project.name.toLowerCase();

/** The applications, in the order the site lists them: the first ring (Alidade, Atlas, Compass), then the second
 * (Astrolabe, Sundial, Caliper), as the drawing places them. */
export const applications: ProjectKey[] = ["alidade", "atlas", "compass", "astrolabe", "sundial", "caliper"];

/** The research projects, in the order the site lists them. */
export const research: ProjectKey[] = [
  "alioth",
  "polaris",
  "nebula",
  "orion",
  "eclipse",
  "quasar",
  "perseus",
  "parallax",
  "comet",
  "omega",
  "aurora",
  "pulsar",
  "phoenix",
  "mira",
  "eridanus",
  "solstice",
  "equinox",
  "cygnus",
  "enceladus",
];

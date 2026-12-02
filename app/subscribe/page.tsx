import type { Metadata } from "next";
import { AccountHero } from "@/components/account/AccountHero";
import { AssetImage } from "@/components/AssetImage";
import { Footer } from "@/components/landing/Footer";
import { Masthead } from "@/components/landing/Masthead";
import { IndexSection } from "@/components/landing/ProjectList";
import { nameClass, projects, type Project } from "@/lib/projects";
import { asset, favicons, page, web } from "@/lib/site";
import "../landing.css";
import "../account.css";

const title = "The Sternbild Subscription";
const description = "One subscription for the agentic features of the Sternbild apps, with four plans. Subscriptions open soon.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: "https://sternbild.org/assets/og.png" },
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

/*
 * A placeholder for the plans page at sternbild.ai/pricing. The Sternbild bar links Subscribe here until that page
 * exists (see docs/asset-references.md). The agentic features below follow each app's own documentation: Caliper's
 * docs/agents/ and roadmap, and Astrolabe's README and docs. Update them when those change.
 */

type App = { project: Project; summary: string; today: React.ReactNode[]; planned: React.ReactNode[] };

const apps: App[] = [
  {
    project: projects.caliper,
    summary: "In Caliper, an engineer and an AI agent build instruments together on a running model, with live views of its tensors straight from the GPU.",
    today: [
      <><strong>Caliper AI</strong>, the built-in agent. Press ⌘K on a panel, a selection or a file, and it proposes a change that you accept or reject.</>,
      <><strong>Side chat</strong>, a pane where your own agent works on the open project through the Agent Client Protocol.</>,
      <><strong>Caliper MCP</strong>, a server that lets outside agents drive the app, with one tool for each command.</>,
      <><strong>Agent-built instruments.</strong> Agents build live panels, controls and GPU programs, and start, fork and stop Python runs.</>,
      <><strong>Approval and undo.</strong> Agent edits wait for your approval, and Caliper records every change and can undo it.</>,
    ],
    planned: [
      <><strong>On-the-spot instruments.</strong> An agent builds a new instrument from a question about the model. This work is in progress.</>,
      <><strong>Saved instruments</strong>, which keep an instrument that an agent built for later use.</>,
      <><strong>A training debugger.</strong></>,
    ],
  },
  {
    project: projects.astrolabe,
    summary: "Astrolabe is a native macOS app that manages knowledge and assets across specialized apps, and adds agents only where they speed up the work.",
    today: [
      <><strong>Agents workspace</strong>, one view of the quota windows and credit balances of your AI providers. Its checks spend no model tokens.</>,
      <><strong>Local models and tools.</strong> Astrolabe shows the memory use of local Ollama models and finds the agent tools installed on your Mac.</>,
      <><strong>Keychain storage</strong> for your API keys.</>,
    ],
    planned: [
      <><strong>Agent launcher</strong>, to start agents from Astrolabe.</>,
      <><strong>Managed Linux virtual machines</strong>, isolated environments with resource budgets for agent work.</>,
      <><strong>Supervised workflows.</strong> Agents work inside the managed machines, with checks and approval gates.</>,
      <><strong>Remote hosts</strong>, to run the same work on other machines.</>,
    ],
  },
];

const plans = [
  { name: "Plus", price: "$10", usage: "1x", note: "The base token allowance." },
  { name: "Pro", price: "$20", usage: "2x", note: "Two times the Plus allowance." },
  { name: "Max", price: "$100", usage: "10x", note: "Ten times the Plus allowance." },
  { name: "Ultra", price: "$200", usage: "20x", note: "Twenty times the Plus allowance." },
];

function AppCard({ app }: { app: App }) {
  const { project } = app;
  return (
    <li className="ac-card ac-app" id={project.name.toLowerCase()}>
      <div className="ac-app-head">
        <AssetImage file={web(project.mark)} width="72" height="72" />
        <h3 className={nameClass(project)}>{project.name}</h3>
        <span className="role">{project.role}</span>
      </div>
      <p>{app.summary}</p>
      <h4>Available Today</h4>
      <ul className="ac-list">{app.today.map((item, i) => <li key={i}>{item}</li>)}</ul>
      <h4>Planned</h4>
      <ul className="ac-list">{app.planned.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </li>
  );
}

export default function Subscribe() {
  return (
    <div id="site">
      <Masthead />
      <main id="top">
        <AccountHero title={title} status="Subscriptions are not open yet, and this page has no checkout.">
          <p>
            One subscription covers the agentic features of the Sternbild apps, today Caliper and Astrolabe. Each plan
            sets a monthly token allowance for those features. GPU hours and cloud storage are priced separately.
          </p>
          <p>
            A subscription is a purchase of services. To belong to the organization itself, see{" "}
            <a href={page("/join/")}>membership</a>.
          </p>
        </AccountHero>

        <IndexSection className="ac-section" id="apps" label="Apps">
          <p className="ac-lead">
            The subscription covers the agent features of each app below. Until subscriptions open, Caliper AI and the
            side chat work with a model provider or an agent that you set up yourself.
          </p>
          <ul className="ac-grid ac-apps">
            {apps.map(app => <AppCard key={app.project.name} app={app} />)}
          </ul>
        </IndexSection>

        <IndexSection className="ac-section" id="plans" label="Plans">
          <p className="ac-lead">
            Each plan gives a monthly token allowance for the agentic features. Usage shows each allowance as a multiple
            of the Plus plan&apos;s allowance.
          </p>
          <ul className="ac-grid ac-plans">
            {plans.map(plan => (
              <li key={plan.name} className="ac-card ac-plan">
                <h3>{plan.name}</h3>
                <span className="ac-price">{plan.price}</span>
                <span className="ac-per">per month</span>
                <span className="ac-usage">{plan.usage} usage</span>
                <p>{plan.note}</p>
              </li>
            ))}
          </ul>
          <p className="ac-foot">Prices are in US dollars. The plans do not include GPU hours or cloud storage.</p>
        </IndexSection>

        <IndexSection className="ac-section" id="compute-and-storage" label="Compute and Storage">
          <p className="ac-lead">
            GPU hours and cloud storage are separate from the plans, and each has its own price. Today, Caliper runs on
            your own Mac or NVIDIA machine.
          </p>
          <ul className="ac-grid ac-pair">
            <li className="ac-card">
              <h3>GPU Hour Credits</h3>
              <p>
                Credits buy hours of hosted GPU time in Caliper Compute, for models and runs that need more than your
                own machine. You buy credits separately from a plan.
              </p>
              <p>
                <a href={page("/join/")}>Members</a> of the Sternbild organization receive a discount on GPU hour
                credits.
              </p>
              <span className="ac-tag">Planned</span>
            </li>
            <li className="ac-card">
              <h3>Cloud Storage</h3>
              <p>
                Caliper Cloud stores your data in the cloud, with a choice of storage options. You buy storage
                separately from a plan.
              </p>
              <span className="ac-tag">Planned</span>
            </li>
          </ul>
        </IndexSection>
      </main>
      <Footer />
    </div>
  );
}

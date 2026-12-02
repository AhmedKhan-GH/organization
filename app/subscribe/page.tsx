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
const description = "One subscription gives Sternbild Credits for GPU hours, cloud storage and agentic features, with four plans. Subscriptions open soon.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: "https://sternbild.org/assets/og.png" },
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

/*
 * A placeholder for the plans page at sternbild.ai/pricing. The Sternbild bar links Subscribe here until that page
 * exists (see docs/asset-references.md). The agentic features below follow each app's own documentation: Caliper's
 * docs/agents/ and roadmap, and Astrolabe's README and docs. Update them when those change. The plan numbers are a
 * proposal that the founder has not approved yet, so the page marks them as proposed.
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
      <><strong>Agents workspace</strong>, one view of the quota windows and credit balances of your AI providers. Its checks do not call any model.</>,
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

/* Credits per dollar rise with each plan, so several smaller plans never add up to one larger plan. */
const plans = [
  { name: "Plus", price: "$10", credits: "1,000", rate: "100", bonus: "None" },
  { name: "Pro", price: "$20", credits: "2,200", rate: "110", bonus: "10%" },
  { name: "Max", price: "$100", credits: "12,500", rate: "125", bonus: "25%" },
  { name: "Ultra", price: "$200", credits: "28,000", rate: "140", bonus: "40%" },
];

const uses = [
  {
    name: "GPU Hours",
    text: "Hosted GPU time in Caliper Compute, for models and runs that need more than your own machine, at a fixed number of credits per GPU hour. Later, credits also pay for other people's GPU nodes through Caliper Router.",
  },
  {
    name: "Cloud Storage",
    text: "Storage for your data in Caliper Cloud, at a fixed number of credits per month for the space you keep. Each month the credits for your current storage are set aside first, so your data stays safe.",
  },
  {
    name: "Agentic Features",
    text: "The agentic features of the Sternbild apps when they run on Sternbild's models or agents. With your own key (BYOK) or your own agent (BYOA), they use no credits for model usage.",
  },
];

const fairUse = [
  "Credits per dollar rise with each plan, so several smaller plans always give fewer credits than one larger plan at the same total price. For example, two Max plans give 25,000 credits, and one Ultra plan gives 28,000.",
  "Credits belong to one account and cannot be moved between accounts.",
  "Limits on concurrent GPU sessions and queue priority rise with the plan.",
  "One person may hold one paid personal plan. Running several accounts through proxies or automation to combine their credits or limits breaks the terms, and linked accounts are counted together.",
  "Teams use one organization account with a shared balance.",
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
            A subscription gives you Sternbild Credits every month. Credits pay for what Sternbild runs for you: GPU
            hours, cloud storage and agentic features on Sternbild&apos;s models or agents.
          </p>
          <p>
            A subscription is a purchase of services. To belong to the organization itself, see{" "}
            <a href={page("/join/")}>membership</a>.
          </p>
        </AccountHero>

        <IndexSection className="ac-section" id="credits" label="Sternbild Credits">
          <p className="ac-lead">
            One credit balance pays for each of these services. Their prices in credits are not set yet.
          </p>
          <ul className="ac-grid ac-three">
            {uses.map(use => (
              <li key={use.name} className="ac-card">
                <h3>{use.name}</h3>
                <p>{use.text}</p>
                <span className="ac-tag">Planned</span>
              </li>
            ))}
          </ul>
        </IndexSection>

        <IndexSection className="ac-section" id="plans" label="Plans">
          <p className="ac-lead">
            Higher plans give more credits per dollar. <strong className="ac-proposed">Proposed</strong> These numbers
            are a proposal and can change before subscriptions open.
          </p>
          <table className="ac-table">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Price per Month</th>
                <th scope="col">Credits per Month</th>
                <th scope="col">Credits per Dollar</th>
                <th scope="col">Bonus over Plus</th>
              </tr>
            </thead>
            <tbody>
              {plans.map(plan => (
                <tr key={plan.name}>
                  <th scope="row">{plan.name}</th>
                  <td data-label="Price per Month">{plan.price}</td>
                  <td data-label="Credits per Month">{plan.credits}</td>
                  <td data-label="Credits per Dollar">{plan.rate}</td>
                  <td data-label="Bonus over Plus">{plan.bonus}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ac-foot">
            Prices are in US dollars. Higher plans get more credits per dollar, and this bonus is the subscriber discount
            on GPU hours. If you run out of credits for compute or agentic features, you can upgrade your plan or top up
            with extra credits at your plan&apos;s rate.
          </p>
        </IndexSection>

        <IndexSection className="ac-section" id="fair-use" label="Fair Use">
          <ul className="ac-list ac-rules">
            {fairUse.map((rule, i) => <li key={i}>{rule}</li>)}
          </ul>
        </IndexSection>

        <IndexSection className="ac-section" id="apps" label="Apps">
          <p className="ac-lead">
            Credits pay for the agentic features below when they run on Sternbild&apos;s models or agents. With your own
            key or your own agent, they use no credits for model usage, and that is how Caliper AI and the side chat
            work today.
          </p>
          <ul className="ac-grid ac-apps">
            {apps.map(app => <AppCard key={app.project.name} app={app} />)}
          </ul>
        </IndexSection>
      </main>
      <Footer />
    </div>
  );
}

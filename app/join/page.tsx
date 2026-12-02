import type { Metadata } from "next";
import { AccountHero } from "@/components/account/AccountHero";
import { Footer } from "@/components/landing/Footer";
import { Masthead } from "@/components/landing/Masthead";
import { IndexSection } from "@/components/landing/ProjectList";
import { asset, favicons, page } from "@/lib/site";
import "../landing.css";
import "../account.css";

const title = "Sternbild Membership";
const description = "Membership in Sternbild, an organization dedicated to advancing human-centered values with AI. Membership opens soon.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: "https://sternbild.org/assets/og.png" },
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

/*
 * A placeholder for the membership page at sternbild.org/join. The Sternbild bar links Join Org here until that page
 * exists (see docs/asset-references.md). The mission repeats the public copy of the landing page. The asks and the
 * perks are a draft for the founder to confirm.
 */

const asks = [
  { name: "Mission Sharing", text: "Tell people about Sternbild's work when you think that it can help them, and point them to its apps and research." },
  { name: "Honest Feedback", text: "Tell the organization what works and what does not work in its apps and research." },
  { name: "Mutual Respect", text: "Treat other members with respect, and keep private what others tell you in confidence." },
];

const perks = [
  { name: "Member Updates", text: "News about the apps and the research projects, sent to members as the work moves forward." },
  { name: "Early Access", text: "Invitations to try new apps and features before they open to everyone, when a preview is available." },
  { name: "Direct Line", text: "A direct channel to the people who build the apps, for questions, ideas and problem reports." },
];

function Cards({ items }: { items: { name: string; text: string }[] }) {
  return (
    <ol className="ac-grid ac-three">
      {items.map((item, i) => (
        <li key={item.name} className="ac-card">
          <span className="ac-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{item.name}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Join() {
  return (
    <div id="site">
      <Masthead />
      <main id="top">
        <AccountHero title={title} status="Membership is not open yet, and its terms can change before it opens.">
          <p>
            Sternbild is an organization for people first. Its members belong to the organization, and they carry its
            message to the people around them.
          </p>
          <p>
            Membership is separate from the <a href={page("/subscribe/")}>subscription</a>. A member belongs to
            Sternbild, and a subscriber buys its services.
          </p>
        </AccountHero>

        <IndexSection className="ac-section" id="mission" label="Mission">
          <p className="ac-mission">Dedicated to advancing human values in the age of AI.</p>
          <p className="ac-mission-body">
            Sternbild is an organization dedicated to advancing human-centered values with AI. It builds{" "}
            <a href={page("/#apps")}>apps</a> for open knowledge, learning, practice and specialized work, and for the
            study of machine learning models.
          </p>
          <p className="ac-mission-body">
            Its <a href={page("/#research")}>research projects</a> work in artificial intelligence, logistics,
            semiconductors, robotics, biotechnology, cybersecurity and quantitative finance.
          </p>
        </IndexSection>

        <IndexSection className="ac-section" id="asks" label="Member Commitments">
          <p className="ac-lead">Sternbild asks three things of its members.</p>
          <Cards items={asks} />
        </IndexSection>

        <IndexSection className="ac-section" id="perks" label="Membership Perks">
          <p className="ac-lead">Members receive three things from Sternbild.</p>
          <Cards items={perks} />
        </IndexSection>
      </main>
      <Footer />
    </div>
  );
}

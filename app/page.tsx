import type { Metadata } from "next";
import { Chart } from "@/components/landing/Chart";
import { Footer } from "@/components/landing/Footer";
import { Masthead } from "@/components/landing/Masthead";
import { IndexSection, ProjectList } from "@/components/landing/ProjectList";
import { applications, projects, research } from "@/lib/projects";
import { asset, favicons } from "@/lib/site";
import "./landing.css";

const description = "Sternbild is an organization dedicated to advancing human-centered values with AI.";

export const metadata: Metadata = {
  title: "Sternbild",
  description,
  openGraph: {
    title: "Sternbild",
    description,
    images: "https://sternbild.org/assets/og.png",
  },
  twitter: { card: "summary_large_image" },
  // A page's icons replace the layout's, so the landing page repeats the tab icons beside its home-screen icon.
  icons: { icon: favicons, apple: asset("sternbild-180.png") },
};

export default function Home() {
  return (
    <>
      <div id="site">
        <Masthead />
        <main id="top">
          <Chart />
          <IndexSection className="index" id="apps" label="Apps">
            <ProjectList lead={[projects.atlas, projects.sundial]} rest={applications.map(key => projects[key])} kicker="App" />
          </IndexSection>
          <IndexSection className="research" id="research" label="Research">
            <ProjectList lead={projects[research[0]]} rest={research.slice(1).map(key => projects[key])} kicker="Project" />
          </IndexSection>
        </main>
        <Footer />
      </div>
    </>
  );
}

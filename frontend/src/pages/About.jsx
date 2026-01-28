import Seo from "../components/Seo.jsx";
import Reveal from "../components/Reveal.jsx";
import CompanyOverview from "../components/CompanyOverview.jsx";
import MissionVision from "../components/MissionVision.jsx";
import CoreValues from "../components/CoreValues.jsx";
import TeamSection from "../components/TeamSection.jsx";
import Achievements from "../components/Achievements.jsx";
import WhyChooseUsShort from "../components/WhyChooseUsShort.jsx";

export default function About() {
  return (
    <>
      <Seo title="About — Architecture" description="Our story, mission, and team." />
      <div className="about-page">
        <Reveal>
          <CompanyOverview />
        </Reveal>
        <MissionVision />
        <CoreValues />
        <TeamSection />
        <Achievements />
        <WhyChooseUsShort />
      </div>
    </>
  );
}

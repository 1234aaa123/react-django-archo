import { useEffect, useState } from "react";
import client from "../api/client.js";
import Reveal from "./Reveal.jsx";

export default function Achievements() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    client.get("/about/achievements/")
      .then(r => setStats(r.data))
      .catch(() => setStats(null));
  }, []);

  const data = stats || {
    years_experience: 15,
    projects_completed: 180,
    ongoing_projects: 12,
    awards_won: 10,
  };

  const items = [
    { label: "Years of Experience", value: data.years_experience },
    { label: "Projects Completed", value: data.projects_completed },
    { label: "Ongoing Projects", value: data.ongoing_projects },
    { label: "Awards Won", value: data.awards_won },
  ];

  return (
    <section className="about-section bg-light">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Achievements & Milestones</h2>
        </Reveal>
        <div className="achievements-grid">
          {items.map((it, idx) => (
            <Reveal key={idx}>
              <div className="achievement-card">
                <span className="achievement-number">{it.value}</span>
                <div className="achievement-label">{it.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

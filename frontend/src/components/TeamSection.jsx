import { useEffect, useState } from "react";
import client from "../api/client.js";
import Reveal from "./Reveal.jsx";

export default function TeamSection() {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    client.get("/about/team/")
      .then(r => setTeam(r.data.results || r.data))
      .catch(() => setTeam([]));
  }, []);

  const prepared = team && team.length ? team : [
    { id: "t1", name: "John Architect", position: "Principal Architect", short_bio: "20+ years in architecture and urban planning.", photo: "" },
    { id: "t2", name: "Jane Designer", position: "Senior Interior Designer", short_bio: "Creates functional, beautiful interiors.", photo: "" },
    { id: "t3", name: "Mike Builder", position: "Project Manager", short_bio: "Ensures timely delivery and quality.", photo: "" },
    { id: "t4", name: "Sarah Engineer", position: "Structural Engineer", short_bio: "Structural analysis and safety.", photo: "" },
  ];

  return (
    <section className="about-section">
      <Reveal>
        <h2 className="section-title">Meet the Team</h2>
      </Reveal>
      <div className="team-grid">
        {prepared.map(m => (
          <Reveal key={m.id}>
            <div className="team-card">
              <img
                className="team-photo"
                src={m.photo || "https://via.placeholder.com/600x400?text=Team+Member"}
                alt={m.name}
                loading="lazy"
              />
              <div className="team-info">
                <h4>{m.name}</h4>
                <span className="position">{m.position}</span>
                <p>{m.short_bio}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

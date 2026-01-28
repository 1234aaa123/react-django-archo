import { useEffect, useState } from "react";
import client from "../api/client.js";
import Reveal from "./Reveal.jsx";

export default function MissionVision() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    client.get("/about/company/")
      .then(r => {
        const data = r.data.results || r.data;
        setInfo(Array.isArray(data) ? data[0] : data);
      })
      .catch(() => setInfo(null));
  }, []);

  const mission = info?.mission_statement || "Design innovative, sustainable environments that enhance life for clients and communities.";
  const vision = info?.vision_statement || "Be a leading architectural firm recognized for excellence in design and client satisfaction.";

  return (
    <section className="about-section bg-light">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Mission & Vision</h2>
        </Reveal>
        <div className="mission-vision-grid">
          <Reveal>
            <div className="mv-card">
              <h3>Mission</h3>
              <p>{mission}</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="mv-card">
              <h3>Vision</h3>
              <p>{vision}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

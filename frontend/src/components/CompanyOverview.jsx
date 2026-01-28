import { useEffect, useState } from "react";
import client from "../api/client.js";
import Reveal from "./Reveal.jsx";

export default function CompanyOverview() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    client.get("/about/company/")
      .then(r => {
        const data = r.data.results || r.data;
        setInfo(Array.isArray(data) ? data[0] : data);
      })
      .catch(() => setInfo(null));
  }, []);

  const overview = info?.overview || "ArchStudio is a premier architectural firm delivering thoughtful, sustainable design across residential, commercial, and public projects.";
  const history = info?.history || "Founded in 2005, we have grown from a boutique studio into a full-service practice recognized for excellence and innovation.";
  const specialization = info?.specialization || "We specialize in architectural design, interior design, and project supervision, with a focus on sustainability and craftsmanship.";

  return (
    <section className="about-section">
      <Reveal>
        <h2 className="section-title">Who We Are</h2>
      </Reveal>
      <Reveal>
        <div className="company-overview">
          <p>{overview}</p>
          <p>{history}</p>
          <p>{specialization}</p>
        </div>
      </Reveal>
    </section>
  );
}

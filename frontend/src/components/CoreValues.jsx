import { useEffect, useState } from "react";
import client from "../api/client.js";
import Reveal from "./Reveal.jsx";
import { User, Search, Lightbulb, Star, Shield, Smile, Leaf } from "lucide-react";

const iconMap = {
  "fa-user-tie": User,
  "fa-search": Search,
  "fa-lightbulb": Lightbulb,
  "fa-star": Star,
  "fa-shield-alt": Shield,
  "fa-smile": Smile,
  "fa-leaf": Leaf,
};

export default function CoreValues() {
  const [values, setValues] = useState([]);

  useEffect(() => {
    client.get("/about/values/")
      .then(r => setValues(r.data.results || r.data))
      .catch(() => setValues([]));
  }, []);

  const prepared = values && values.length ? values : [
    { id: "v1", value_name: "Professionalism", description: "Highest standards of conduct and ethics.", icon_name: "fa-user-tie" },
    { id: "v2", value_name: "Innovation", description: "Embracing new ideas and technologies.", icon_name: "fa-lightbulb" },
    { id: "v3", value_name: "Excellence", description: "Striving for perfection in every detail.", icon_name: "fa-star" },
    { id: "v4", value_name: "Sustainability", description: "Environmentally responsible design practices.", icon_name: "fa-leaf" },
  ];

  return (
    <section className="about-section">
      <Reveal>
        <h2 className="section-title">Our Core Values</h2>
      </Reveal>
      <div className="values-grid">
        {prepared.map(v => {
          const Icon = iconMap[v.icon_name] || Star;
          return (
            <Reveal key={v.id}>
              <div className="value-card">
                <div className="value-icon"><Icon size={36} /></div>
                <h4>{v.value_name}</h4>
                <p>{v.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

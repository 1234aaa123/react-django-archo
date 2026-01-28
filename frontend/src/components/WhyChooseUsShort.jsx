import Reveal from "./Reveal.jsx";
import { CheckCircle, Clock, Users, Star } from "lucide-react";

export default function WhyChooseUsShort() {
  const items = [
    { icon: Star, title: "Quality Designs", text: "Thoughtful, modern, and durable architecture." },
    { icon: Clock, title: "On-Time Delivery", text: "Reliable planning and project supervision." },
    { icon: Users, title: "Professional Team", text: "Certified architects, designers, and engineers." },
    { icon: CheckCircle, title: "Client-Centered", text: "Your goals and vision guide every decision." },
  ];

  return (
    <section className="about-section">
      <Reveal>
        <h2 className="section-title">Why Choose Us</h2>
      </Reveal>
      <div className="wcu-short-grid">
        {items.map((Item, idx) => {
          const Icon = Item.icon;
          return (
            <Reveal key={idx}>
              <div className="wcu-item">
                <div className="wcu-icon"><Icon size={24} /></div>
                <div className="wcu-content">
                  <h4>{Item.title}</h4>
                  <p>{Item.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

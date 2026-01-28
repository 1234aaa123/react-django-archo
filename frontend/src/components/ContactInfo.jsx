import Reveal from "./Reveal.jsx";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from "lucide-react";

export default function ContactInfo() {
  const items = [
    { icon: Phone, title: "Phone", text: "+1 (555) 123-4567" },
    { icon: Mail, title: "Email", text: "info@archstudio.com" },
    { icon: MapPin, title: "Office", text: "123 Architecture Ave, New York, NY 10001" },
    { icon: Clock, title: "Hours", text: "Mon–Fri, 9:00 – 18:00" },
  ];
  return (
    <section className="about-section bg-light">
      <div className="container">
        <Reveal><h2 className="section-title">Contact Information</h2></Reveal>
        <div className="values-grid">
          {items.map((it, idx) => {
            const Icon = it.icon;
            return (
              <Reveal key={idx}>
                <div className="value-card" style={{textAlign:"left"}}>
                  <div className="value-icon" style={{justifyContent:"flex-start"}}><Icon size={28} /></div>
                  <h4>{it.title}</h4>
                  <p>{it.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div style={{display:"flex", gap:16, justifyContent:"center", marginTop:24}}>
          <a aria-label="Facebook" href="#" className="wcu-icon"><Facebook size={20} /></a>
          <a aria-label="Instagram" href="#" className="wcu-icon"><Instagram size={20} /></a>
          <a aria-label="LinkedIn" href="#" className="wcu-icon"><Linkedin size={20} /></a>
        </div>
      </div>
    </section>
  );
}

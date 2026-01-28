import Reveal from "./Reveal";

export default function WhyChooseUs() {
  const features = [
    { title: "15+ Years Experience", desc: "Proven track record in the industry." },
    { title: "Certified Architects", desc: "Professional and qualified team." },
    { title: "High-Quality Designs", desc: "Innovative and sustainable solutions." },
    { title: "Reliable Supervision", desc: "Strict quality control on site." },
    { title: "Fast Delivery", desc: "Efficient project management." },
    { title: "Client-Centered", desc: "Your vision is our priority." },
  ];

  return (
    <section className="why-choose-us section-padding bg-dark text-white">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>Why Choose Us</h2>
          </div>
          
          <div className="features-grid">
            {features.map((f, index) => (
              <div key={index} className="feature-box">
                <div className="feature-icon">✔</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

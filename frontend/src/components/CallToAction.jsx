import Reveal from "./Reveal.jsx";

export default function CallToAction() {
  const scrollToForm = () => {
    const el = document.getElementById("contact-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="about-section bg-light">
      <div className="container" style={{textAlign:"center"}}>
        <Reveal>
          <h2 className="section-title">Ready to Start?</h2>
        </Reveal>
        <p style={{maxWidth:800, margin:"0 auto 24px", color:"#555"}}>
          Have a building idea or project in mind? We’re ready to bring it to life.
        </p>
        <button className="btn" onClick={scrollToForm}>Let’s Talk</button>
      </div>
    </section>
  );
}

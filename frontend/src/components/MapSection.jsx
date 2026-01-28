import Reveal from "./Reveal.jsx";

export default function MapSection() {
  return (
    <section className="about-section">
      <Reveal><h2 className="section-title">Find Us</h2></Reveal>
      <div className="map" style={{borderRadius:8, overflow:"hidden"}}>
        <iframe
          title="Office Location"
          src="https://maps.google.com/maps?q=New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="420"
          style={{border:0}}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

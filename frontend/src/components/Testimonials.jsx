import Reveal from "./Reveal";

export default function Testimonials({ testimonials }) {
  const list = Array.isArray(testimonials) ? testimonials : [];
  if (list.length === 0) return null;

  return (
    <section className="testimonials section-padding bg-light">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>Client Testimonials</h2>
          </div>

          <div className="testimonials-grid">
            {list.map((t) => (
              <div key={t.id} className="testimonial-card">
                <div className="stars">{"★".repeat(t.rating)}</div>
                <p className="message">"{t.message}"</p>
                <h4 className="client-name">- {t.name}</h4>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

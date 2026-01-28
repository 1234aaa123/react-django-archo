import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function ServicePreview({ services }) {
  // Take only first 4 services
  const list = Array.isArray(services) ? services : [];
  const previewServices = list.slice(0, 4);

  return (
    <section className="service-preview section-padding bg-light">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive architectural solutions for every need.</p>
          </div>

          <div className="services-grid-preview">
            {previewServices.map((s) => {
              const title = s.service_name || s.title;
              const description = s.service_description || s.description;
              const image = s.service_image || s.icon;

              return (
                <div key={s.id} className="service-card-preview">
                  <div className="icon-wrapper">
                    {image ? (
                      <img src={image} alt={title} />
                    ) : (
                      <div className="default-icon"></div>
                    )}
                  </div>
                  <h3>{title}</h3>
                  <p>{description.substring(0, 100)}...</p>
                </div>
              );
            })}
          </div>

          <div className="section-footer">
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

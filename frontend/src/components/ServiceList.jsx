import { Link } from "react-router-dom";

export default function ServiceList({ services, showLink = false }) {
  return (
    <div className="services-grid">
      {services.map(s => {
        // Handle both new and old field names for backward compatibility during transition
        const title = s.service_name || s.title;
        const description = s.service_description || s.description;
        const image = s.service_image || s.icon;

        return (
          <div key={s.id} className="service-card">
            <div className="service-icon-wrapper">
              {image ? (
                <img className="service-icon" src={image} alt={title} loading="lazy" />
              ) : (
                <img className="service-icon" src="/icons/service-default.svg" alt={title}
                  onError={(e) => { e.target.style.display = 'none' }} />
              )}
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            {showLink && <Link to="/services" className="service-link">Learn More <span>→</span></Link>}
          </div>
        );
      })}
    </div>
  );
}

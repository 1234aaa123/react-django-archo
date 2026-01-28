import { useEffect, useState } from "react";
import client from "../api/client.js";
import ServiceList from "../components/ServiceList.jsx";
import Seo from "../components/Seo.jsx";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    client.get("/services/")
      .then(r => setServices(r.data.results || r.data))
      .catch(err => console.error("Failed to fetch services", err));
  }, []);

  const preparedServices = services && services.length ? services : [
    {
      id: "svc1",
      service_name: "Architectural Design",
      service_description: "Conceptual to detailed architectural drawings and design solutions tailored to client needs."
    },
    {
      id: "svc2",
      service_name: "Building Construction",
      service_description: "Expert residential and commercial building development with structural detailing."
    },
    {
      id: "svc3",
      service_name: "Project Supervision & Management",
      service_description: "End-to-end project oversight with on-site monitoring and quality assurance."
    },
    {
      id: "svc4",
      service_name: "Renovation & Remodeling",
      service_description: "Transforming spaces through facility upgrades, space redesign, and modernization."
    },
    {
      id: "svc5",
      service_name: "Interior Design",
      service_description: "Creative space planning, furniture layout, and lighting schemes."
    },
    {
      id: "svc6",
      service_name: "Consultation Services",
      service_description: "Professional architectural advice, land assessment, and building cost estimation."
    }
  ];

  return (
    <>
      <Seo title="Services — Architecture" description="Architecture and design services." />
      <div className="services-page">
        <section className="services-intro">
          <h1>Our Expertise</h1>
          <p>
            We provide a comprehensive range of architectural and construction services,
            blending aesthetic excellence with functional precision to bring your vision to life.
          </p>
        </section>

        <ServiceList services={preparedServices} />
      </div>
    </>
  );
}

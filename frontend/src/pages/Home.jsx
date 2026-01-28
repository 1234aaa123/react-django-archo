import { useEffect, useState } from "react";
import client from "../api/client.js";
import Seo from "../components/Seo.jsx";
import HeroSection from "../components/HeroSection.jsx";
import AboutPreview from "../components/AboutPreview.jsx";
import ServicePreview from "../components/ServicePreview.jsx";
import FeaturedProjects from "../components/FeaturedProjects.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import Testimonials from "../components/Testimonials.jsx";
import ContactCTA from "../components/ContactCTA.jsx";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    // Fetch Projects (Completed & Upcoming)
    client.get("/projects/").then(r => setProjects(r.data.results || r.data))
      .catch(err => console.error("Error fetching projects:", err));

    // Fetch Services
    client.get("/services/").then(r => setServices(r.data.results || r.data))
      .catch(err => console.error("Error fetching services:", err));

    // Fetch Testimonials
    client.get("/testimonials/").then(r => setTestimonials(r.data.results || r.data))
      .catch(err => console.error("Error fetching testimonials:", err));
  }, []);

  return (
    <>
      <Seo title="Home — Architecture" description="Building the future with innovation and precision." />

      <HeroSection />
      <AboutPreview />
      <ServicePreview services={services} />
      <FeaturedProjects projects={projects} />
      <WhyChooseUs />
      <Testimonials testimonials={testimonials} />
      <ContactCTA />
    </>
  );
}

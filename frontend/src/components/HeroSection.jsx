import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function HeroSection() {
  return (
    <section className="hero-modern">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <Reveal>
          <h1>Building the Future with Innovation and Precision</h1>
          <p>We design sustainable, aesthetic, and functional spaces that inspire and endure.</p>
          <div className="hero-actions">
            <Link to="/portfolio" className="btn btn-primary">View Projects</Link>
            <Link to="/contact" className="btn btn-outline-white">Contact Us</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

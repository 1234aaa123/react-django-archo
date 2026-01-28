import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Designing Tomorrow's Architecture Today</h1>
        <p>We create innovative, sustainable, and beautiful spaces that inspire and endure.</p>
        <div className="hero-actions">
          <Link to="/portfolio" className="btn">View Our Work</Link>
          <Link to="/contact" className="btn btn-outline">Start a Project</Link>
        </div>
      </div>
    </section>
  );
}

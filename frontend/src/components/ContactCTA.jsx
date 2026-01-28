import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function ContactCTA() {
  return (
    <section className="contact-cta section-padding text-center">
      <div className="container">
        <Reveal>
          <h2>Ready to Start Your Project?</h2>
          <p>Let's build something amazing together.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Contact Us</Link>
        </Reveal>
      </div>
    </section>
  );
}

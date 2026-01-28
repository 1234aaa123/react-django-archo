import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function AboutPreview() {
  return (
    <section className="about-preview section-padding">
      <div className="container">
        <Reveal>
          <div className="about-content">
            <div className="about-text">
              <h2>Who We Are</h2>
              <p className="lead">
                ArchStudio is a premier architecture firm dedicated to transforming visions into reality.
              </p>
              <p>
                With over a decade of experience, we specialize in residential, commercial, and industrial projects. 
                Our mission is to deliver sustainable, innovative, and cost-effective design solutions that stand the test of time. 
                Clients trust us for our attention to detail, technical expertise, and client-centered approach.
              </p>
              <Link to="/about" className="btn btn-outline">Read More About Us</Link>
            </div>
            <div className="about-image">
               {/* Placeholder for about image or decorative element */}
               <div className="img-placeholder"></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

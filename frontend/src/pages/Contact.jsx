import ContactForm from "../components/ContactForm.jsx";
import Seo from "../components/Seo.jsx";
import Reveal from "../components/Reveal.jsx";
import ContactInfo from "../components/ContactInfo.jsx";
import MapSection from "../components/MapSection.jsx";
import CallToAction from "../components/CallToAction.jsx";

export default function Contact() {
  return (
    <>
      <Seo title="Contact — Architecture" description="Contact our architecture studio." />
      <div className="about-page">
        <Reveal>
          <div className="section-header">
            <h2>Contact Us</h2>
          </div>
        </Reveal>
        <ContactInfo />
        <section className="about-section">
          <Reveal><h2 className="section-title">Send a Message</h2></Reveal>
          <ContactForm />
        </section>
        <MapSection />
        <CallToAction />
      </div>
    </>
  );
}

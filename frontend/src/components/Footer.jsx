export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h4>ArchStudio</h4>
          <p>Creating exceptional architecture that stands the test of time.</p>
          <div className="socials">
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Twitter">TW</a>
            <a href="#" aria-label="LinkedIn">LI</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>123 Architecture Ave<br />New York, NY 10001</p>
          <p>info@archstudio.com<br />+1 (555) 123-4567</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/portfolio">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} ArchStudio. All rights reserved.</div>
    </footer>
  );
}

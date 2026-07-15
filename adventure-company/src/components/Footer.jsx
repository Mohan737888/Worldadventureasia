import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaChevronRight,
  FaMountain,
} from "react-icons/fa";
import "./Footer.css";

/* ── Data ─────────────────────────────────────────────────────────── */
const companyLinks = [
  { label: "About Us",    to: "/about"    },
  { label: "Our Services",to: "/services" },
  { label: "Projects",    to: "/projects" },
  { label: "Gallery",     to: "/projects" },
  { label: "Contact",     to: "/contact"  },
];

const activities = [
  "Zip Line",
  "Rope Course",
  "Climbing Wall",
  "Adventure Tower",
  "Kids Adventure Park",
  "Sky Cycling",
];

const quickLinks = [
  { label: "Home",     to: "/" },
  { label: "About",    to: "/about"    },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Projects", to: "/projects" },
  { label: "Contact",  to: "/contact"  },
];

const contactInfo = [
  {
    icon: <FaPhoneAlt />,
    label: "Phone",
    lines: ["+91 99715 53296", "+91 87654 32109"],
  },
  {
    icon: <FaEnvelope />,
    label: "Email",
    lines: ["info@ziplineasia.com", "projects@ziplineasia.com"],
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Office",
    lines: ["42, Adventure Hub, Sector 18", "Gurugram, Haryana — 122015, India"],
  },
  {
    icon: <FaClock />,
    label: "Working Hours",
    lines: ["Mon – Sat: 9:00 AM – 6:30 PM", "Sunday: 10:00 AM – 4:00 PM"],
  },
];

const socialLinks = [
  {
    icon: <FaInstagram />,
    label: "Instagram",
    href: "https://instagram.com",
    color: "#e1306c",
  },
  {
    icon: <FaFacebookF />,
    label: "Facebook",
    href: "https://facebook.com",
    color: "#1877f2",
  },
  {
    icon: <FaLinkedinIn />,
    label: "LinkedIn",
    href: "https://linkedin.com",
    color: "#0a66c2",
  },
  {
    icon: <FaYoutube />,
    label: "YouTube",
    href: "https://youtube.com",
    color: "#ff0000",
  },
];

/* ── Component ────────────────────────────────────────────────────── */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="footer" aria-label="Site footer">

      {/* ── Top glow accent bar ── */}
      <div className="footer-top-bar" aria-hidden="true" />

      {/* ── Main Grid ── */}
      <div className="footer-container">
        <div className="footer-grid">

          {/* ── Col 1: Brand + Social + Newsletter ── */}
          <div className="footer-brand-col">
            {/* Logo / Brand */}
            <Link to="/" className="footer-logo" aria-label="Zipline Asia — Home">
              <span className="footer-logo-icon" aria-hidden="true">
                <FaMountain />
              </span>
              <span className="footer-logo-text">
                Zipline<span className="footer-logo-accent">Asia</span>
              </span>
            </Link>

            <p className="footer-brand-tagline">
              Engineering World-Class Adventure Experiences
            </p>
            <p className="footer-brand-desc">
              India's premier adventure park design &amp; installation company.
              Trusted by resorts, schools.
              ISO-certified safety standards in every project.
            </p>

            {/* Social Icons */}
            <div className="footer-socials" role="list" aria-label="Social media links">
              {socialLinks.map(({ icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  className="footer-social-btn"
                  aria-label={`Follow us on ${label}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="listitem"
                  style={{ "--social-color": color }}
                >
                  {icon}
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="footer-newsletter">
              <h4 className="footer-newsletter-title">Stay in the Loop</h4>
              <p className="footer-newsletter-sub">
                Get project updates &amp; adventure news delivered to your inbox.
              </p>
              <form
                className="footer-newsletter-form"
                onSubmit={handleSubscribe}
                aria-label="Newsletter subscription"
                noValidate
              >
                <div className="footer-input-wrap">
                  <FaEnvelope className="footer-input-icon" aria-hidden="true" />
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    className="footer-newsletter-input"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(""); }}
                    aria-label="Email address for newsletter"
                    aria-describedby={error ? "footer-newsletter-error" : undefined}
                    autoComplete="email"
                  />
                </div>
                <button
                  type="submit"
                  className="footer-newsletter-btn"
                  aria-label="Subscribe to newsletter"
                >
                  {subscribed ? "Subscribed ✓" : "Subscribe"}
                  {!subscribed && <FaArrowRight className="footer-btn-arrow" aria-hidden="true" />}
                </button>
              </form>
              {error && (
                <p id="footer-newsletter-error" className="footer-newsletter-error" role="alert">
                  {error}
                </p>
              )}
              {subscribed && (
                <p className="footer-newsletter-success" role="status">
                  🎉 Welcome aboard! You'll hear from us soon.
                </p>
              )}
            </div>
          </div>

          {/* ── Col 2: Company ── */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">
              <span className="footer-col-title-accent" aria-hidden="true" />
              Company
            </h3>
            <ul className="footer-link-list" aria-label="Company navigation">
              {companyLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="footer-link">
                    <FaChevronRight className="footer-link-arrow" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Adventure Activities ── */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">
              <span className="footer-col-title-accent" aria-hidden="true" />
              Adventure Activities
            </h3>
            <ul className="footer-link-list" aria-label="Adventure activities">
              {activities.map((act) => (
                <li key={act}>
                  <Link to="/services" className="footer-link">
                    <FaChevronRight className="footer-link-arrow" aria-hidden="true" />
                    {act}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Quick Links ── */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">
              <span className="footer-col-title-accent" aria-hidden="true" />
              Quick Links
            </h3>
            <ul className="footer-link-list" aria-label="Quick navigation links">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="footer-link">
                    <FaChevronRight className="footer-link-arrow" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 5: Contact + Map ── */}
          <div className="footer-contact-col">
            <h3 className="footer-col-title">
              <span className="footer-col-title-accent" aria-hidden="true" />
              Contact Us
            </h3>

            <address className="footer-contact-list" aria-label="Contact information">
              {contactInfo.map(({ icon, label, lines }) => (
                <div className="footer-contact-item" key={label}>
                  <span className="footer-contact-icon" aria-hidden="true">
                    {icon}
                  </span>
                  <div className="footer-contact-text">
                    <span className="footer-contact-label">{label}</span>
                    {lines.map((line) => (
                      <span className="footer-contact-value" key={line}>
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </address>

            {/* Google Map Placeholder */}
            <div className="footer-map-wrap" aria-label="Office location map">
              <iframe
                title="Zipline Asia Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.2453595049756!2d77.0438657!3d28.4594962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5fe8e5c64b1e!2sSector%2018%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1721067500000!5m2!1sen!2sin"
                className="footer-map"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Google Maps showing Zipline Asia office"
              />
              <div className="footer-map-overlay" aria-hidden="true">
                <span className="footer-map-badge">
                  <FaMapMarkerAlt />
                  Gurugram, India
                </span>
              </div>
            </div>
          </div>

        </div>{/* /footer-grid */}
      </div>{/* /footer-container */}

      {/* ── Divider ── */}
      <div className="footer-divider" aria-hidden="true" />

      {/* ── Copyright Bar ── */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copyright">
            © 2026{" "}
            <span className="footer-copyright-brand">Zipline Asia</span>.
            {" "}All Rights Reserved.
          </p>
          <p className="footer-bottom-tagline">
            Built with passion for adventure 🏔️ · ISO Certified Safety Standards
          </p>
        </div>
      </div>

    </footer>
  );
}

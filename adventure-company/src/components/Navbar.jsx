import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import logo from "../assets/logo.webp";
import "./Navbar.css";

const navLinks = [
  { to: "/",        label: "Home"     },
  { to: "/about",   label: "About"    },
  { to: "/services",label: "Services" },
  { to: "/products",label: "Products" },
  { to: "/projects",label: "Projects" },
  { to: "/contact", label: "Contact"  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  /* Scroll detection for glass effect intensification */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close menu on route change */
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar${scrolled ? " scrolled" : ""}`} role="banner">

        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={closeMenu} aria-label="Zipline Asia — Home">
          <img src={logo} alt="Zipline Asia Logo" width="90" height="50" />
        </Link>

        {/* Desktop Navigation */}
        <nav role="navigation" aria-label="Main navigation">
          <ul className="nav-links">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={location.pathname === to ? "active" : ""}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <Link to="/contact" className="nav-cta desktop-cta" aria-label="Get a free quote">
          <FaPhoneAlt size={13} />
          Get Quote
        </Link>

        {/* Hamburger Toggle */}
        <button
          className={`menu-toggle${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
        </button>

      </header>

      {/* Mobile Navigation Overlay */}
      <nav
        id="mobile-nav"
        className={`mobile-nav-overlay${menuOpen ? " open" : ""}`}
        role="navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-nav-links">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={closeMenu}
                className={location.pathname === to ? "active" : ""}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-nav-cta-wrap">
          <Link to="/contact" className="mobile-nav-cta" onClick={closeMenu}>
            <FaPhoneAlt size={14} />
            Get Free Quote
          </Link>
        </div>
      </nav>
    </>
  );
}

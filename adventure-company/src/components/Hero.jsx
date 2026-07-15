import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPlayCircle, FaShieldAlt } from "react-icons/fa";
import hero from "../assets/hero.webp";
import "./Hero.css";

/* ── Animation Variants ─────────────────────────────────────────────── */
const fadeUp = {
  initial:   { opacity: 0, y: 40 },
  animate:   { opacity: 1, y: 0  },
  transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
};

const fadeLeft = {
  initial:   { opacity: 0, x: -50 },
  animate:   { opacity: 1, x: 0   },
  transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] },
};

const fadeRight = {
  initial:   { opacity: 0, x: 50  },
  animate:   { opacity: 1, x: 0   },
  transition: { duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] },
};

const staggerChildren = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const fadeUpChild = {
  initial:   { opacity: 0, y: 24 },
  animate:   { opacity: 1, y: 0  },
  transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
};

/* ── Trust Data ─────────────────────────────────────────────────────── */
const trustItems = [
  { number: "120+", label: "Projects Delivered" },
  { number: "18+",  label: "Years Experience"   },
  { number: "100%", label: "Safety Record"       },
];

/* ── Component ──────────────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section
      className="hero-section"
      aria-label="Hero — Building World-Class Adventure Parks"
    >
      {/* Decorative background elements */}
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="hero-inner">

        {/* ── Left Content ── */}
        <motion.div
          className="hero-content"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {/* Badge */}
          <motion.span className="hero-badge" variants={fadeUpChild}>
            <span className="hero-badge-dot" aria-hidden="true" />
            Engineering · Design · Installation
          </motion.span>

          {/* Headline */}
          <motion.h1 className="hero-title" variants={fadeUpChild}>
            <span className="hero-title-top">Building World&apos;s Best</span>
            <span className="hero-title-accent">Adventure Parks</span>
          </motion.h1>

          {/* Description */}
          <motion.p className="hero-description" variants={fadeUpChild}>
            We design and build Zip Lines, Rope Courses, Climbing Walls,
            Adventure Towers and complete Adventure Parks with world-class
            safety standards — trusted by resorts, schools and tourism
            destinations across World.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="hero-actions" variants={fadeUpChild}>
            <Link to="/contact" className="hero-btn-primary" id="hero-cta-primary">
              Get Free Quote
              <span className="hero-btn-arrow" aria-hidden="true">
                <FaArrowRight size={11} />
              </span>
            </Link>

            <Link to="/projects" className="hero-btn-ghost" id="hero-cta-ghost">
              <FaPlayCircle className="hero-btn-play-icon" size={18} aria-hidden="true" />
              View Projects
            </Link>
          </motion.div>

          {/* Trust Strip */}
          <motion.div className="hero-trust" variants={fadeUpChild} role="list" aria-label="Key stats">
            {trustItems.map(({ number, label }) => (
              <div className="trust-item" key={label} role="listitem">
                <span className="trust-number">{number}</span>
                <span className="trust-label">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right Visual ── */}
        <motion.div className="hero-visual" {...fadeRight}>
          <div className="hero-image-wrap">
            <img
              src={hero}
              alt="Zipline Asia — Adventure Park Construction in action"
              className="hero-img"
              loading="eager"
              width="580"
              height="435"
            />

            {/* Floating glass badge */}
            <div className="hero-image-badge" aria-hidden="true">
              <span className="image-badge-icon">
                <FaShieldAlt size={20} color="var(--color-orange)" />
              </span>
              <div className="image-badge-text">
                <span className="image-badge-title">ISO Certified Safety</span>
                <span className="image-badge-sub">World-class standards</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Scroll cue */}
      <a
        href="#services"
        className="hero-scroll-cue"
        aria-label="Scroll to services section"
      >
        <span className="hero-scroll-label">Explore</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>

    </section>
  );
}
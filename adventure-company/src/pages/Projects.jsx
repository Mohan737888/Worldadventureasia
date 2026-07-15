import { FaMapMarkerAlt, FaArrowRight, FaTag } from "react-icons/fa";
import PageMeta from "../components/PageMeta";
import SpicecampWebp from "../assets/Spicecamp.webp";
import ArribaWebp    from "../assets/Arriba.webp";
import thirdWebp     from "../assets/third.webp";
import MandavarWebp  from "../assets/Mandavar.webp";
import fiveWebp      from "../assets/five.webp";
import bridgeWebp    from "../assets/bridge.webp";

/* ── Static data — outside component ── */
const projects = [
  {
    title:    "SPICE CAMPS",
    image:    SpicecampWebp,
    location: "Nauradhar, Himachal Pradesh",
    type:     "Adventure Camp Development",
    w: 600, h: 375,
  },
  {
    title:    "ARRIBA ADVENTURE",
    image:    ArribaWebp,
    location: "Chandigarh",
    type:     "Adventure Park Installation",
    w: 600, h: 375,
  },
  {
    title:    "ARAVALI ORCHARD",
    image:    thirdWebp,
    location: "Gurugram, Haryana",
    type:     "Adventure Activities",
    w: 600, h: 375,
  },
  {
    title:    "MANDAVAR NATURE PARK",
    image:    MandavarWebp,
    location: "Mandi, Himachal Pradesh",
    type:     "Nature Adventure Park",
    w: 600, h: 375,
  },
  {
    title:    "BAKHLI NATURE PARK",
    image:    fiveWebp,
    location: "Pandoh, Himachal Pradesh",
    type:     "Outdoor Adventure Zone",
    w: 600, h: 375,
  },
  {
    title:    "SUSPENSION FOOTOVER BRIDGES",
    image:    bridgeWebp,
    location: "Gohar, Himachal Pradesh",
    type:     "Bridge Engineering",
    w: 600, h: 375,
  },
];

 const statsBar = [
   { number: "150+", label: "Projects Delivered" },
  { number: "13+",  label: "States Covered"     },
   { number: "18+",  label: "Years Experience"    },
  { number: "100%", label: "Safety Focused"      },
];
export default function Projects() {
  return (
    <>
      <PageMeta
        title="Landmark Projects — Portfolio"
        description="Explore Zipline Asia's portfolio: Spice Camps, Arriba Adventure, Aravali Orchard, Mandavar Nature Park and more — delivering world-class adventure infrastructure across India."
        canonical="https://zipline-asia.com/projects"
      />

      <div className="page-wrapper">

        {/* ── Page Hero ── */}
        <section className="page-hero" aria-labelledby="projects-hero-heading">
          <span className="section-label" aria-hidden="true">Our Portfolio</span>
          <h1 id="projects-hero-heading">
            Landmark{" "}
            <span style={{ color: "var(--color-orange)" }}>Projects</span>
          </h1>
          <p style={{ marginTop: "1rem" }}>
            Delivering world-class adventure infrastructure,
            engineering excellence and unforgettable outdoor experiences.
          </p>
        </section>

        <main id="main-content">
          {/* ── Projects Grid ── */}
          <section
            style={{ padding: "var(--section-py) var(--section-px)" }}
            aria-label="Projects portfolio"
          >
            <div
              style={{
                maxWidth: "var(--container)",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "clamp(1rem, 2.5vw, 1.75rem)",
              }}
            >
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="premium-card"
                  style={{ padding: 0, overflow: "hidden", gap: 0 }}
                  aria-label={project.title}
                >
                  {/* Project Image */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16 / 10",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.location}`}
                      loading="lazy"
                      decoding="async"
                      width={project.w}
                      height={project.h}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1)",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.07)"; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                    />
                    {/* Gradient overlay */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "40%",
                        background: "linear-gradient(to top, rgba(6,13,34,0.85) 0%, transparent 100%)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>

                  {/* Card Body */}
                  <div
                    style={{
                      padding: "clamp(1.25rem, 3vw, 1.75rem)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.6rem",
                      flex: 1,
                    }}
                  >
                    <h2
                      style={{
                        fontSize: "var(--font-h4)",
                        fontWeight: 800,
                        color: "var(--color-white)",
                        letterSpacing: "0.01em",
                        lineHeight: 1.2,
                      }}
                    >
                      {project.title}
                    </h2>

                    <p
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        color: "var(--color-text-muted)",
                        fontSize: "var(--font-sm)",
                      }}
                    >
                      <FaMapMarkerAlt
                        style={{ color: "var(--color-orange)", flexShrink: 0 }}
                        size={12}
                        aria-hidden="true"
                      />
                      {project.location}
                    </p>

                    <p
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        color: "var(--color-orange-light)",
                        fontSize: "var(--font-xs)",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                      }}
                    >
                      <FaTag size={10} aria-hidden="true" />
                      {project.type}
                    </p>

                    <a
                      href="/contact"
                      className="btn btn-primary"
                      style={{
                        marginTop: "auto",
                        fontSize: "var(--font-sm)",
                        padding: "0.75rem 1.5rem",
                        alignSelf: "flex-start",
                      }}
                      aria-label={`View case study for ${project.title}`}
                    >
                      View Case Study
                      <FaArrowRight size={12} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ── Stats Bar ── */}
          <section
            style={{
              background: "linear-gradient(135deg, #c45800 0%, var(--color-orange) 100%)",
              padding: "clamp(3rem, 7vw, 5rem) var(--section-px)",
              position: "relative",
              overflow: "hidden",
            }}
            aria-label="Company statistics"
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(0,0,0,0.1) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <ul
              style={{
                position: "relative",
                zIndex: 1,
                maxWidth: "var(--container)",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
                gap: "clamp(1.5rem, 4vw, 2.5rem)",
                textAlign: "center",
                listStyle: "none",
                padding: 0,
              }}
            >
              {statsBar.map(({ number, label }) => (
                <li key={label}>
                  <div
                    style={{
                      fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
                      fontWeight: 900,
                      color: "var(--color-white)",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                    }}
                    aria-label={`${number} ${label}`}
                  >
                    {number}
                  </div>
                  <div
                    aria-hidden="true"
                    style={{ fontSize: "var(--font-sm)", color: "rgba(255,255,255,0.8)", marginTop: "0.5rem", fontWeight: 500 }}
                  >
                    {label}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </main>

      </div>
    </>
  );
}
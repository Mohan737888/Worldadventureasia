import {
  FaMountain,
  FaTree,
  FaShieldAlt,
  FaTools,
  FaCampground,
  FaRoute,
  FaArrowRight,
} from "react-icons/fa";
import PageMeta from "../components/PageMeta";

/* ── Static data — outside component, no re-allocation on re-render ── */
const services = [
  {
    iconType:   "route",
    title:      "Zip Line",
    desc:       "International standard zip line installation with complete safety engineering, certified hardware and professional rigging.",
    highlights: ["Steel cable systems", "Full safety audit", "Custom length & height"],
  },
  {
    iconType:   "tree",
    title:      "Rope Course",
    desc:       "Low & High Rope Courses for schools, resorts and parks — designed to build trust, leadership and teamwork.",
    highlights: ["Low & high elements", "Team-building circuits", "Certified instructors"],
  },
  {
    iconType:   "mountain",
    title:      "Climbing Wall",
    desc:       "Artificial climbing walls for indoor & outdoor adventure parks, from beginner bouldering to competition-grade overhangs.",
    highlights: ["Custom holds & routes", "Indoor & outdoor", "All skill levels"],
  },
  {
    iconType:   "campground",
    title:      "Adventure Parks",
    desc:       "Complete adventure park planning, design & execution from concept to launch — turnkey delivery with full documentation.",
    highlights: ["Site survey & design", "Turnkey construction", "Staff training"],
  },
  {
    iconType:   "tools",
    title:      "Installation",
    desc:       "Professional installation using certified equipment and trained engineers ensuring every element meets global safety benchmarks.",
    highlights: ["Certified engineers", "Load testing", "Safety documentation"],
  },
  {
    iconType:   "shield",
    title:      "Safety Inspection",
    desc:       "Annual maintenance, inspection & safety certification to keep your adventure park performing safely year after year.",
    highlights: ["Annual inspections", "Wear & tear audits", "Certification renewal"],
  },
];

const iconMap = {
  route:     <FaRoute      size={24} aria-hidden="true" />,
  tree:      <FaTree       size={24} aria-hidden="true" />,
  mountain:  <FaMountain   size={24} aria-hidden="true" />,
  campground:<FaCampground  size={24} aria-hidden="true" />,
  tools:     <FaTools      size={24} aria-hidden="true" />,
  shield:    <FaShieldAlt  size={24} aria-hidden="true" />,
};

export default function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Adventure Services"
        description="Zipline Asia provides Zip Line installation, Rope Courses, Climbing Walls, complete Adventure Parks, professional installation and safety inspections — all to international standards across India."
        canonical="https://zipline-asia.com/services"
      />

      <div className="page-wrapper">

        {/* ── Page Hero ── */}
        <section className="page-hero" aria-labelledby="services-hero-heading">
          <span className="section-label" aria-hidden="true">What We Offer</span>
          <h1 id="services-hero-heading">
            Complete Adventure{" "}
            <span style={{ color: "var(--color-orange)" }}>Solutions</span>
          </h1>
          <p style={{ marginTop: "1rem" }}>
            We provide world-class adventure park design, manufacturing,
            installation and annual maintenance across India.
          </p>
        </section>

        <main id="main-content">
          {/* ── Services Grid ── */}
          <section
            style={{ padding: "var(--section-py) var(--section-px)", background: "var(--color-bg-deep)" }}
            aria-label="Services catalogue"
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
              {services.map((item) => (
                <article
                  key={item.title}
                  className="premium-card"
                  style={{ gap: "1.25rem", cursor: "default" }}
                  aria-label={item.title}
                >
                  {/* Icon */}
                  <div
                    aria-hidden="true"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "3.5rem",
                      height: "3.5rem",
                      background: "rgba(255,122,0,0.12)",
                      border: "1px solid rgba(255,122,0,0.2)",
                      borderRadius: "var(--radius-md)",
                      color: "var(--color-orange)",
                      flexShrink: 0,
                    }}
                  >
                    {iconMap[item.iconType]}
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h2
                      style={{
                        fontSize: "var(--font-h4)",
                        fontWeight: 700,
                        marginBottom: "0.625rem",
                        color: "var(--color-white)",
                      }}
                    >
                      {item.title}
                    </h2>
                    <p style={{ color: "var(--color-text-muted)", fontSize: "var(--font-body)", lineHeight: 1.75 }}>
                      {item.desc}
                    </p>
                  </div>

                  {/* Highlights */}
                  <ul
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.4rem",
                      marginTop: "auto",
                      paddingTop: "1rem",
                      borderTop: "1px solid var(--color-border)",
                      listStyle: "none",
                      padding: "1rem 0 0",
                    }}
                  >
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "var(--font-sm)",
                          color: "var(--color-text-soft)",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: "5px",
                            height: "5px",
                            background: "var(--color-orange)",
                            borderRadius: "50%",
                            flexShrink: 0,
                          }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--color-orange)",
                      fontSize: "var(--font-sm)",
                      fontWeight: 700,
                      textDecoration: "none",
                      transition: "gap 150ms",
                    }}
                    aria-label={`Enquire about ${item.title}`}
                  >
                    Learn More <FaArrowRight size={12} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </section>

          {/* ── CTA Strip ── */}
          <section
            style={{
              background: "var(--color-bg-section)",
              borderTop: "1px solid var(--color-border)",
              padding: "clamp(3rem, 7vw, 5rem) var(--section-px)",
              textAlign: "center",
            }}
            aria-labelledby="services-cta-heading"
          >
            <h2
              id="services-cta-heading"
              style={{ fontSize: "var(--font-h2)", fontWeight: 800, marginBottom: "1rem" }}
            >
              Ready to Build Your Adventure Park?
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "var(--font-body-lg)",
                maxWidth: "36rem",
                margin: "0 auto 2rem",
                lineHeight: 1.75,
              }}
            >
              Get in touch with our team for a free consultation and customized project quote.
            </p>
            <a href="/contact" className="btn btn-primary" style={{ display: "inline-flex" }}>
              Get Free Quote <FaArrowRight size={14} aria-hidden="true" />
            </a>
          </section>
        </main>

      </div>
    </>
  );
}
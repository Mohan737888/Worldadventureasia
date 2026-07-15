import { useMemo } from "react";
import { FaAward, FaMountain, FaUsers } from "react-icons/fa";
import PageMeta from "../components/PageMeta";

/* ── Static data — defined outside component so objects never re-created ── */
const expeditions = [
  "Mt. Kedar Dome",
  "Mt. Satopanth",
  "Mt. Nun Kun",
  "Mt. Trishuli",
  "Mt. Chombu",
];

const achievements = [
  {
    iconType: "mountain",
    title: "Himalayan Veteran",
    desc:  "Summited 5 Himalayan peaks including Mt. Satopanth and Mt. Nun Kun.",
  },
  {
    iconType: "users",
    title: "30+ Years Leadership",
    desc:  "Ex-Indian Army Cavalry Officer — war-wounded veteran and expedition commander.",
  },
  {
    iconType: "award",
    title: "Industry Pioneer",
    desc:  "Founded Travel Brace Pvt. Ltd. in 1994; later established ZIPLINE ASIA.",
  },
];

const iconMap = {
  mountain: <FaMountain size={22} aria-hidden="true" />,
  users:    <FaUsers    size={22} aria-hidden="true" />,
  award:    <FaAward    size={22} aria-hidden="true" />,
};

/* ── CSS class-based hover styles to avoid imperative DOM mutation ─────── */
const peakCardStyle = {
  background:  "var(--color-bg-card)",
  border:      "1px solid var(--color-border)",
  borderRadius:"var(--radius-lg)",
  padding:     "1.5rem 1rem",
  textAlign:   "center",
  cursor:      "default",
  transition:  "border-color var(--transition-normal), transform var(--transition-normal), background var(--transition-normal)",
};

export default function About() {
  return (
    <>
      <PageMeta
        title="About — Meet the Founder"
        description="Major Satnaam Singh (Retd.), Ex-Indian Army Cavalry Officer and Himalayan mountaineer, founded Zipline Asia with 30+ years of adventure tourism and expedition leadership experience."
        canonical="https://zipline-asia.com/about"
      />

      <div className="page-wrapper">

        {/* ── Page Hero ── */}
        <section className="page-hero" aria-labelledby="about-hero-heading">
          <span className="section-label" aria-hidden="true">Our Story</span>
          <h1 id="about-hero-heading">
            Meet the <span style={{ color: "var(--color-orange)" }}>Founder</span>
          </h1>
          <p style={{ marginTop: "1rem" }}>
            Major Satnaam Singh (Retd.) — Founder &amp; Chief Adventure Strategist
          </p>
        </section>

        <main id="main-content">

          {/* ── Founder Section ── */}
          <section
            style={{ padding: "var(--section-py) var(--section-px)" }}
            aria-labelledby="founder-heading"
          >
            <div
              style={{
                maxWidth: "var(--container)",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                gap: "clamp(2rem, 5vw, 4rem)",
                alignItems: "center",
              }}
            >
              {/* Founder Image Placeholder */}
              <div
                role="img"
                aria-label="Founder photo placeholder"
                style={{
                  width: "100%",
                  aspectRatio: "4/5",
                  maxHeight: "520px",
                  background: "linear-gradient(135deg, var(--color-bg-card) 0%, var(--color-bg-card-2) 100%)",
                  borderRadius: "var(--radius-xl)",
                  border: "1px solid var(--color-border)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                  color: "var(--color-text-muted)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "radial-gradient(circle at 30% 30%, rgba(255,122,0,0.08) 0%, transparent 60%)",
                  }}
                />
                <FaUsers size={48} style={{ color: "var(--color-orange)", opacity: 0.4 }} aria-hidden="true" />
                <span style={{ fontSize: "var(--font-sm)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  Founder Photo
                </span>
              </div>

              {/* Founder Bio */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div>
                  <span className="section-label" aria-hidden="true">About the Founder</span>
                  <h2
                    id="founder-heading"
                    style={{
                      fontSize: "var(--font-h2)",
                      fontWeight: 800,
                      lineHeight: 1.2,
                      marginTop: "0.5rem",
                      marginBottom: "1.25rem",
                    }}
                  >
                    A Lifetime Dedicated to Adventure
                  </h2>
                  <p style={{ color: "var(--color-text-soft)", fontSize: "var(--font-body-lg)", lineHeight: 1.85 }}>
                    Major Satnaam Singh (Retd.) is a distinguished Ex-Indian Army
                    Officer from the Cavalry and a war-wounded veteran with more than
                    30 years of experience in adventure tourism, outdoor leadership,
                    and expedition management.
                  </p>
                  <p style={{ color: "var(--color-text-soft)", fontSize: "var(--font-body-lg)", lineHeight: 1.85, marginTop: "1rem" }}>
                    His military discipline, combined with decades of experience in
                    mountaineering and adventure sports, laid the foundation of
                    ZIPLINE ASIA — where engineering excellence, innovation, and
                    international safety standards come together.
                  </p>
                </div>

                {/* Achievement Badges */}
                <ul style={{ display: "grid", gap: "1rem", listStyle: "none", padding: 0 }}>
                  {achievements.map(({ iconType, title, desc }) => (
                    <li
                      key={title}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "1rem",
                        background: "var(--color-bg-card)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-md)",
                        padding: "1rem 1.25rem",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          width: "2.5rem",
                          height: "2.5rem",
                          background: "rgba(255,122,0,0.12)",
                          border: "1px solid rgba(255,122,0,0.2)",
                          borderRadius: "var(--radius-sm)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--color-orange)",
                        }}
                      >
                        {iconMap[iconType]}
                      </div>
                      <div>
                        <h3 style={{ fontSize: "var(--font-body)", fontWeight: 700, marginBottom: "0.25rem" }}>
                          {title}
                        </h3>
                        <p style={{ fontSize: "var(--font-sm)", color: "var(--color-text-muted)", lineHeight: 1.6 }}>
                          {desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ── Himalayan Expeditions ── */}
          <section
            style={{
              background: "var(--color-bg-section)",
              padding: "var(--section-py) var(--section-px)",
              borderTop: "1px solid var(--color-border)",
              borderBottom: "1px solid var(--color-border)",
            }}
            aria-labelledby="expeditions-heading"
          >
            <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: "clamp(2rem, 4vw, 3.5rem)" }}>
                <span className="section-label" aria-hidden="true">Himalayan Legacy</span>
                <h2
                  id="expeditions-heading"
                  style={{ fontSize: "var(--font-h2)", fontWeight: 800, marginTop: "0.5rem" }}
                >
                  Himalayan Expeditions
                </h2>
              </div>

              <ul
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))",
                  gap: "clamp(0.75rem, 2vw, 1.25rem)",
                  listStyle: "none",
                  padding: 0,
                }}
              >
                {expeditions.map((peak) => (
                  <li key={peak} style={peakCardStyle}>
                    <FaMountain
                      size={20}
                      style={{ color: "var(--color-orange)", margin: "0 auto 0.75rem" }}
                      aria-hidden="true"
                    />
                    <h3 style={{ fontSize: "var(--font-sm)", fontWeight: 700, lineHeight: 1.4 }}>
                      {peak}
                    </h3>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── The Journey ── */}
          <section
            style={{ padding: "var(--section-py) var(--section-px)" }}
            aria-labelledby="journey-heading"
          >
            <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
              <span className="section-label" aria-hidden="true">Company Journey</span>
              <h2
                id="journey-heading"
                style={{ fontSize: "var(--font-h2)", fontWeight: 800, margin: "0.5rem 0 1.5rem" }}
              >
                The Journey
              </h2>
              <p style={{ color: "var(--color-text-soft)", fontSize: "var(--font-body-lg)", lineHeight: 1.9 }}>
                In 1994, Major Satnaam Singh founded{" "}
                <strong style={{ color: "var(--color-white)" }}>Travel Brace Pvt. Ltd.</strong>,
                delivering premium Domestic Holidays, International Tours, Adventure
                Travel, Luxury Holidays, MICE, Educational Tours and Experiential Travel.
              </p>
              <p style={{ color: "var(--color-text-soft)", fontSize: "var(--font-body-lg)", lineHeight: 1.9, marginTop: "1.25rem" }}>
                Inspired by the growing demand for professionally designed outdoor
                recreation, he later established{" "}
                <strong style={{ color: "var(--color-orange)" }}>ZIPLINE ASIA</strong> to
                build world-class adventure parks, zip lines, rope courses, climbing
                walls and complete outdoor recreation facilities across India.
              </p>
            </div>
          </section>

          {/* ── Leadership Philosophy ── */}
          <section
            style={{
              background: "linear-gradient(135deg, #c45800 0%, var(--color-orange) 50%, var(--color-orange-bright) 100%)",
              padding: "var(--section-py) var(--section-px)",
              position: "relative",
              overflow: "hidden",
            }}
            aria-labelledby="philosophy-heading"
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(0,0,0,0.15) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <div style={{ position: "relative", zIndex: 1, maxWidth: "52rem", margin: "0 auto", textAlign: "center" }}>
              <span aria-hidden="true" style={{ fontSize: "clamp(4rem, 10vw, 8rem)", color: "rgba(255,255,255,0.15)", fontFamily: "Georgia, serif", lineHeight: 0.8, display: "block", marginBottom: "-1rem", userSelect: "none" }}>
                &ldquo;
              </span>
              <h2
                id="philosophy-heading"
                style={{ fontSize: "var(--font-h2)", fontWeight: 800, color: "var(--color-white)", marginBottom: "1.5rem" }}
              >
                Leadership Philosophy
              </h2>
              <blockquote style={{ fontSize: "var(--font-body-lg)", fontStyle: "italic", color: "rgba(255,255,255,0.9)", lineHeight: 1.85, marginBottom: "2rem" }}>
                &ldquo;Adventure is not merely about conquering mountains or crossing
                rivers. It is about discovering confidence, building character,
                embracing challenges, and creating experiences that stay with us
                for a lifetime.&rdquo;
              </blockquote>
              <cite style={{ display: "block", fontSize: "var(--font-body)", fontWeight: 700, color: "rgba(255,255,255,0.75)", fontStyle: "normal" }}>
                — Major Satnaam Singh (Retd.)
              </cite>
            </div>
          </section>

        </main>
      </div>
    </>
  );
}
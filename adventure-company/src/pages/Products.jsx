import { useCallback } from "react";
import { FaArrowRight } from "react-icons/fa";
import PageMeta from "../components/PageMeta";
import towersWebp          from "../assets/towers.webp";
import climbingWebp        from "../assets/climbing.webp";
import KidsAdventureparkWebp from "../assets/KidsAdventurepark.webp";
import NetcourseWebp       from "../assets/Netcourse.webp";
import RopecourseWebp      from "../assets/Ropecourse.webp";
import ZiplineWebp         from "../assets/Zipline.webp";

/* ── Static data — outside component so no re-creation on render ── */
const products = [
  {
    title: "Zip Line",
    image: ZiplineWebp,
    desc:  "Professional zip line systems engineered for resorts, adventure parks and tourism destinations.",
    tag:   "Most Popular",
    w: 480, h: 300,
  },
  {
    title: "Rope Course",
    image: RopecourseWebp,
    desc:  "High Rope & Low Rope Courses designed to international standards for all age groups.",
    tag:   null,
    w: 480, h: 300,
  },
  {
    title: "Climbing Wall",
    image: climbingWebp,
    desc:  "Indoor & Outdoor climbing walls for all skill levels — from beginner to advanced.",
    tag:   null,
    w: 480, h: 300,
  },
  {
    title: "Adventure Tower",
    image: towersWebp,
    desc:  "Multi-activity towers featuring climbing, rappelling, suspension bridges and net obstacles.",
    tag:   null,
    w: 480, h: 300,
  },
  {
    title: "Kids Adventure Park",
    image: KidsAdventureparkWebp,
    desc:  "Safe, exciting adventure structures specially engineered and certified for children.",
    tag:   "Family Favourite",
    w: 480, h: 300,
  },
  {
    title: "Net Course",
    image: NetcourseWebp,
    desc:  "Sky nets, suspension bridges and aerial obstacle courses for a unique aerial adventure.",
    tag:   null,
    w: 480, h: 300,
  },
];

export default function Products() {
  return (
    <>
      <PageMeta
        title="Adventure Products"
        description="Premium adventure equipment: Zip Lines, Rope Courses, Climbing Walls, Adventure Towers, Kids Parks and Net Courses — engineered for safety, durability and unforgettable experiences."
        canonical="https://zipline-asia.com/products"
      />

      <div className="page-wrapper">

        {/* ── Page Hero ── */}
        <section className="page-hero" aria-labelledby="products-hero-heading">
          <span className="section-label" aria-hidden="true">Our Range</span>
          <h1 id="products-hero-heading">
            Adventure{" "}
            <span style={{ color: "var(--color-orange)" }}>Products</span>
          </h1>
          <p style={{ marginTop: "1rem" }}>
            Premium adventure equipment engineered for safety,
            durability and unforgettable experiences.
          </p>
        </section>

        <main id="main-content">
          {/* ── Products Grid ── */}
          <section
            style={{ padding: "var(--section-py) var(--section-px)" }}
            aria-label="Products catalogue"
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
              {products.map((item) => (
                <article
                  key={item.title}
                  className="premium-card"
                  style={{ padding: 0, overflow: "hidden", gap: 0 }}
                  aria-label={item.title}
                >
                  {/* Product Image */}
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
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      width={item.w}
                      height={item.h}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.06)"; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                    />
                    {item.tag && (
                      <span
                        aria-label={item.tag}
                        style={{
                          position: "absolute",
                          top: "0.875rem",
                          left: "0.875rem",
                          background: "var(--color-orange)",
                          color: "#fff",
                          fontSize: "var(--font-xs)",
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div
                    style={{
                      padding: "clamp(1.25rem, 3vw, 1.75rem)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                      flex: 1,
                    }}
                  >
                    <h2
                      style={{
                        fontSize: "var(--font-h4)",
                        fontWeight: 800,
                        color: "var(--color-white)",
                        lineHeight: 1.2,
                      }}
                    >
                      {item.title}
                    </h2>

                    <p
                      style={{
                        color: "var(--color-text-muted)",
                        fontSize: "var(--font-body)",
                        lineHeight: 1.7,
                        flex: 1,
                      }}
                    >
                      {item.desc}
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
                      aria-label={`Get a quote for ${item.title}`}
                    >
                      Get a Quote
                      <FaArrowRight size={12} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>

      </div>
    </>
  );
}
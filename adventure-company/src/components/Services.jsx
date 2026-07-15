import {
  FaMountain,
  FaTools,
  FaTree,
  FaArrowRight,
  FaShieldAlt,
  FaDraftingCompass,
} from "react-icons/fa";
import "./Services.css";

const services = [
  {
    title: "Zip Line Installation",
    desc:  "Professional zip line design and installation to international safety standards — built for resorts, camps and adventure parks.",
    icon:  <FaMountain size={22} />,
  },
  {
    title: "Rope Course",
    desc:  "High and low rope courses for schools, resorts and adventure parks — engineered for team-building and thrilling experiences.",
    icon:  <FaTree size={22} />,
  },
  {
    title: "Climbing Wall",
    desc:  "Custom indoor and outdoor climbing walls for all skill levels, from beginner-friendly bouldering to competition walls.",
    icon:  <FaMountain size={22} />,
  },
  {
    title: "Adventure Towers",
    desc:  "Multi-activity adventure towers featuring climbing, rappelling, sky bridges and net challenges — all custom-designed.",
    icon:  <FaTools size={22} />,
  },
  {
    title: "Adventure Park Design",
    desc:  "End-to-end planning, engineering, design and construction of complete adventure parks for any terrain and scale.",
    icon:  <FaDraftingCompass size={22} />,
  },
  {
    title: "Maintenance & Safety",
    desc:  "Comprehensive annual inspection, repair and safety certification services to keep your park performing at peak condition.",
    icon:  <FaShieldAlt size={22} />,
  },
];

export default function Services() {
  return (
    <section className="services-section" aria-label="Our Services">
      <div className="services-inner">

        <header className="services-header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Complete Adventure Solutions</h2>
          <p className="section-body" style={{ marginTop: "1rem" }}>
            We design, manufacture and install world-class adventure attractions
            for resorts, schools, amusement parks and tourism destinations.
          </p>
        </header>

        <div className="services-grid" role="list">
          {services.map((item, index) => (
            <article
              className="service-card"
              key={index}
              role="listitem"
            >
              <div className="service-icon" aria-hidden="true">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="service-link" aria-label={`Learn more about ${item.title}`}>
                Learn More
                <FaArrowRight size={12} />
              </button>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
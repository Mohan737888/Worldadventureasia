import "./Stats.css";

const stats = [
  { number: "120+",  label: "Projects Delivered" },
  { number: "250+",  label: "Happy Clients"       },
  { number: "18+",   label: "Years Experience"    },
  { number: "100%",  label: "Safety Record"       },
];

export default function Stats() {
  return (
    <section className="stats-section" aria-label="Key Statistics">
      <div className="stats-inner">
        {stats.map(({ number, label }) => (
          <div className="stat-box" key={label}>
            <span className="stat-number">{number}</span>
            <div className="stat-divider" aria-hidden="true" />
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
import { useState, useCallback } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import PageMeta from "../components/PageMeta";

/* ── Static contact info — outside component ── */
const contactInfo = [
  {
    iconType: "phone",
    label: "Call Us",
    value: "+91 99715 53296",
    sub:   "Available Mon–Sat",
  },
  {
    iconType: "email",
    label: "Email Us",
    value: "info@zipline-asia.com",
    sub:   "We reply within 24 hours",
  },
  {
    iconType: "map",
    label: "Visit Us",
    value: "New delhi, India",
    sub:   "By appointment",
  },
  {
    iconType: "clock",
    label: "Working Hours",
    value: "Mon – Sat: 9:00 AM – 6:00 PM",
    sub:   "IST",
  },
];

const contactIconMap = {
  phone: <FaPhoneAlt     size={18} aria-hidden="true" />,
  email: <FaEnvelope     size={18} aria-hidden="true" />,
  map:   <FaMapMarkerAlt size={18} aria-hidden="true" />,
  clock: <FaClock        size={18} aria-hidden="true" />,
};

const INITIAL_FORM = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form,      setForm]      = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  /* Memoised handlers — stable reference, no child re-render triggers */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(INITIAL_FORM);
    }, 800);
  }, []);

  const handleReset = useCallback(() => setSubmitted(false), []);

  return (
    <>
      <PageMeta
        title="Contact Us — Get a Free Quote"
        description="Contact Zipline Asia for a free consultation on adventure park design, zip line installation, rope courses and climbing walls. We reply within 24 hours."
        canonical="https://zipline-asia.com/contact"
      />

      <div className="page-wrapper">

        {/* ── Page Hero ── */}
        <section className="page-hero" aria-labelledby="contact-hero-heading">
          <span className="section-label" aria-hidden="true">Contact Us</span>
          <h1 id="contact-hero-heading">
            Get In{" "}
            <span style={{ color: "var(--color-orange)" }}>Touch</span>
          </h1>
          <p style={{ marginTop: "1rem" }}>
            Have a project in mind? Reach out and our team will help you build
            your next adventure park, zip line or rope course.
          </p>
        </section>

        <main id="main-content">
          <section style={{ padding: "var(--section-py) var(--section-px)" }}>
            <div
              style={{
                maxWidth: "var(--container)",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
                gap: "clamp(1.5rem, 4vw, 3rem)",
                alignItems: "start",
              }}
            >

              {/* ── Left: Contact Info ── */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

                <div style={{ marginBottom: "0.5rem" }}>
                  <h2
                    style={{ fontSize: "var(--font-h3)", fontWeight: 800, marginBottom: "0.5rem" }}
                  >
                    Let&apos;s Build Something Amazing
                  </h2>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "var(--font-body)", lineHeight: 1.75 }}>
                    Our adventure engineering team is ready to help you design and
                    deliver a world-class adventure experience.
                  </p>
                </div>

                <ul style={{ display: "flex", flexDirection: "column", gap: "1rem", listStyle: "none", padding: 0 }}>
                  {contactInfo.map(({ iconType, label, value, sub }) => (
                    <li
                      key={label}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "1rem",
                        background: "var(--color-bg-card)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-lg)",
                        padding: "1.125rem 1.25rem",
                        transition: "border-color 280ms ease, transform 280ms ease",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          width: "2.5rem",
                          height: "2.5rem",
                          flexShrink: 0,
                          background: "rgba(255,122,0,0.12)",
                          border: "1px solid rgba(255,122,0,0.2)",
                          borderRadius: "var(--radius-sm)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--color-orange)",
                        }}
                      >
                        {contactIconMap[iconType]}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <h3 style={{ fontSize: "var(--font-sm)", fontWeight: 700, marginBottom: "0.2rem", color: "var(--color-white)" }}>
                          {label}
                        </h3>
                        <p style={{ fontSize: "var(--font-body)", color: "var(--color-text-soft)", wordBreak: "break-word" }}>
                          {value}
                        </p>
                        <p style={{ fontSize: "var(--font-xs)", color: "var(--color-text-dim)", marginTop: "0.15rem" }}>
                          {sub}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Right: Contact Form ── */}
              <div
                style={{
                  background: "var(--color-bg-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "clamp(1.5rem, 4vw, 2.5rem)",
                }}
              >
                {submitted ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "1rem",
                      minHeight: "360px",
                      textAlign: "center",
                    }}
                    role="status"
                    aria-live="polite"
                  >
                    <FaCheckCircle size={52} style={{ color: "var(--color-orange)" }} aria-hidden="true" />
                    <h3 style={{ fontSize: "var(--font-h3)", fontWeight: 800, color: "var(--color-white)" }}>
                      Message Sent!
                    </h3>
                    <p style={{ color: "var(--color-text-muted)", fontSize: "var(--font-body)", maxWidth: "22rem" }}>
                      Thanks! Your message has been received. We&apos;ll get back to
                      you within 24 hours.
                    </p>
                    <button
                      className="btn btn-outline"
                      onClick={handleReset}
                      style={{ marginTop: "0.5rem" }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
                    aria-label="Contact form"
                  >
                    <h3 style={{ fontSize: "var(--font-h4)", fontWeight: 800, marginBottom: "0.25rem" }}>
                      Send Us a Message
                    </h3>

                    {/* Name + Phone row */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
                        gap: "1rem",
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                        <label htmlFor="contact-name" style={labelStyle}>
                          Full Name <span style={{ color: "var(--color-orange)" }} aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          style={inputStyle}
                          onFocus={onFocusInput}
                          onBlur={onBlurInput}
                          aria-required="true"
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                        <label htmlFor="contact-phone" style={labelStyle}>
                          Phone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                          placeholder="Phone number"
                          style={inputStyle}
                          onFocus={onFocusInput}
                          onBlur={onBlurInput}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                      <label htmlFor="contact-email" style={labelStyle}>
                        Email Address <span style={{ color: "var(--color-orange)" }} aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        style={inputStyle}
                        onFocus={onFocusInput}
                        onBlur={onBlurInput}
                        aria-required="true"
                      />
                    </div>

                    {/* Message */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                      <label htmlFor="contact-message" style={labelStyle}>
                        Message <span style={{ color: "var(--color-orange)" }} aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us about your project, location and budget…"
                        style={{ ...inputStyle, resize: "vertical", minHeight: "120px", lineHeight: "1.6" }}
                        onFocus={onFocusInput}
                        onBlur={onBlurInput}
                        aria-required="true"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={loading}
                      style={{ width: "100%", opacity: loading ? 0.7 : 1, transition: "opacity 200ms" }}
                      aria-busy={loading}
                    >
                      {loading ? "Sending…" : "Send Message"}
                      {!loading && <FaArrowRight size={13} aria-hidden="true" />}
                    </button>
                  </form>
                )}
              </div>

            </div>
          </section>
        </main>

      </div>
    </>
  );
}

/* ── Shared static styles (defined outside component) ── */
const labelStyle = {
  fontSize: "var(--font-sm)",
  color: "var(--color-text-muted)",
  fontWeight: 600,
};

const inputStyle = {
  width: "100%",
  background: "rgba(2, 8, 24, 0.6)",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--radius-md)",
  padding: "0.8rem 1rem",
  color: "var(--color-white)",
  fontSize: "var(--font-body)",
  fontFamily: "inherit",
  outline: "none",
  transition: "border-color 200ms ease, box-shadow 200ms ease",
  boxSizing: "border-box",
};

/* Stable event handlers — defined outside component, no re-creation */
function onFocusInput(e) {
  e.target.style.borderColor = "var(--color-orange)";
  e.target.style.boxShadow   = "0 0 0 3px rgba(255,122,0,0.12)";
}
function onBlurInput(e) {
  e.target.style.borderColor = "var(--color-border)";
  e.target.style.boxShadow   = "none";
}

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import { content } from "../i18n/content.js";
import { useGsapFadeIn } from "../hooks/useGsapFadeIn.js";

const initialForm = {
  name: "",
  email: "",
  country: "",
  dates: "",
  interests: {
    food: false,
    culture: false,
    nightlife: false,
    shopping: false,
    tech: false,
  },
  message: "",
};

function FormPage() {
  const { language } = useLanguage();
  const t = content.form;
  const sectionRef = useGsapFadeIn({ delay: 0.05 });

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleInterestChange = (key) => (event) => {
    const { checked } = event.target;
    setForm((prev) => ({
      ...prev,
      interests: {
        ...prev.interests,
        [key]: checked,
      },
    }));
  };

  const validate = () => {
    const newErrors = {};
    const messages = t.submit.errors;

    if (!form.name.trim()) newErrors.name = messages.required[language];
    if (!form.email.trim()) {
      newErrors.email = messages.required[language];
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = messages.email[language];
    }
    if (!form.country.trim()) newErrors.country = messages.required[language];

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);

    setTimeout(() => {
      // Aquí podría ir una llamada real a una API
      // eslint-disable-next-line no-console
      console.log("Form data", form);
      setSubmitting(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 900);
  };

  const f = t.fields;

  return (
    <section ref={sectionRef} className="page-grid">
      <div>
        <p className="section-kicker">{t.title[language]}</p>
        <h2 className="section-title" style={{ marginBottom: "0.7rem" }}>
          Tokyo / Travel form
        </h2>
        <p className="section-subtitle" style={{ maxWidth: "28rem", marginBottom: "1.4rem" }}>
          {t.subtitle[language]}
        </p>

        <ul
          style={{
            paddingLeft: "1.1rem",
            margin: 0,
            listStyle: "disc",
            fontSize: "0.85rem",
            color: "rgba(231,231,247,0.78)",
          }}
        >
          <li>
            {language === "es"
              ? "Esta demo no guarda ni envía tus datos. Úsalo como inspiración para tu propia landing."
              : "This demo does not store or send your data. Use it as inspiration for your own landing."}
          </li>
        </ul>

        {submitted && (
          <div
            className="glass-panel"
            style={{
              marginTop: "1.4rem",
              padding: "0.9rem 1.1rem",
              borderRadius: "14px",
              border: "1px solid rgba(0,212,255,0.6)",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "0.9rem",
                marginBottom: "0.15rem",
              }}
            >
              {t.submit.successTitle[language]}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "0.82rem",
                color: "rgba(231,231,247,0.82)",
              }}
            >
              {t.submit.successBody[language]}
            </p>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-panel"
        style={{
          padding: "1.3rem 1.4rem 1.5rem",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexDirection: "column",
          gap: "0.9rem",
        }}
      >
        <div>
          <label
            htmlFor="name"
            style={{
              display: "block",
              fontSize: "0.85rem",
              marginBottom: "0.25rem",
            }}
          >
            {f.name.label[language]}
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={handleChange("name")}
            placeholder={f.name.placeholder[language]}
            style={{
              width: "100%",
              padding: "0.6rem 0.8rem",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(5,5,18,0.85)",
              color: "#fff",
              fontSize: "0.85rem",
            }}
          />
          {errors.name && (
            <p style={{ color: "#ff8da1", fontSize: "0.78rem", marginTop: "0.2rem" }}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            style={{
              display: "block",
              fontSize: "0.85rem",
              marginBottom: "0.25rem",
            }}
          >
            {f.email.label[language]}
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            placeholder={f.email.placeholder[language]}
            style={{
              width: "100%",
              padding: "0.6rem 0.8rem",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(5,5,18,0.85)",
              color: "#fff",
              fontSize: "0.85rem",
            }}
          />
          {errors.email && (
            <p style={{ color: "#ff8da1", fontSize: "0.78rem", marginTop: "0.2rem" }}>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="country"
            style={{
              display: "block",
              fontSize: "0.85rem",
              marginBottom: "0.25rem",
            }}
          >
            {f.country.label[language]}
          </label>
          <input
            id="country"
            type="text"
            value={form.country}
            onChange={handleChange("country")}
            placeholder={f.country.placeholder[language]}
            style={{
              width: "100%",
              padding: "0.6rem 0.8rem",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(5,5,18,0.85)",
              color: "#fff",
              fontSize: "0.85rem",
            }}
          />
          {errors.country && (
            <p style={{ color: "#ff8da1", fontSize: "0.78rem", marginTop: "0.2rem" }}>
              {errors.country}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="dates"
            style={{
              display: "block",
              fontSize: "0.85rem",
              marginBottom: "0.25rem",
            }}
          >
            {f.dates.label[language]}
          </label>
          <input
            id="dates"
            type="text"
            value={form.dates}
            onChange={handleChange("dates")}
            placeholder={f.dates.placeholder[language]}
            style={{
              width: "100%",
              padding: "0.6rem 0.8rem",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(5,5,18,0.85)",
              color: "#fff",
              fontSize: "0.85rem",
            }}
          />
        </div>

        <fieldset
          style={{
            border: "1px solid rgba(255,255,255,0.16)",
            borderRadius: "12px",
            padding: "0.7rem 0.9rem 0.8rem",
          }}
        >
          <legend
            style={{
              fontSize: "0.82rem",
              padding: "0 0.25rem",
            }}
          >
            {f.interests.label[language]}
          </legend>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
              gap: "0.4rem 0.8rem",
              marginTop: "0.2rem",
            }}
          >
            {Object.entries(f.interests.options).map(([key, labels]) => (
              <label
                key={key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.8rem",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={form.interests[key]}
                  onChange={handleInterestChange(key)}
                  style={{ accentColor: "#e6002e" }}
                />
                <span>{labels[language]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="message"
            style={{
              display: "block",
              fontSize: "0.85rem",
              marginBottom: "0.25rem",
            }}
          >
            {f.message.label[language]}
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            onChange={handleChange("message")}
            placeholder={f.message.placeholder[language]}
            style={{
              width: "100%",
              padding: "0.6rem 0.8rem",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(5,5,18,0.85)",
              color: "#fff",
              fontSize: "0.85rem",
              resize: "vertical",
            }}
          />
        </div>

        <div style={{ marginTop: "0.2rem" }}>
          <button
            type="submit"
            className="primary-btn"
            disabled={submitting}
            style={submitting ? { opacity: 0.7, cursor: "default" } : undefined}
          >
            <span className="pulse" />
            <span>
              {submitting
                ? t.submit.sending[language]
                : t.submit.label[language]}
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}

export default FormPage;


import { useLanguage } from "../context/LanguageContext.jsx";

const FLAGS = {
  es: "https://flagcdn.com/w20/es.png",
  en: "https://flagcdn.com/w20/gb.png",
};

const labels = { es: "ES", en: "EN" };

function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="glass-panel"
      style={{
        display: "inline-flex",
        padding: "2px",
        borderRadius: 999,
        background:
          "linear-gradient(120deg, rgba(230,0,46,0.9), rgba(0,212,255,0.7))",
      }}
    >
      {["es", "en"].map((lng) => (
        <button
          key={lng}
          type="button"
          onClick={() => setLanguage(lng)}
          style={{
            borderRadius: 999,
            border: "none",
            padding: "0.3rem 0.65rem 0.3rem 0.5rem",
            fontSize: "0.75rem",
            cursor: "pointer",
            backgroundColor: language === lng ? "#02010a" : "transparent",
            color: "#fff",
            opacity: language === lng ? 1 : 0.7,
            transition: "background-color 180ms ease, opacity 180ms ease",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
          }}
        >
          <img
            src={FLAGS[lng]}
            alt=""
            width={20}
            height={14}
            style={{ display: "block", borderRadius: 2 }}
            aria-hidden
          />
          <span>{labels[lng]}</span>
        </button>
      ))}
    </div>
  );
}

export default LanguageToggle;


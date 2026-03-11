import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { content } from "../i18n/content.js";
import { useGsapFadeIn } from "../hooks/useGsapFadeIn.js";

const HERO_IMAGE =
  "https://images.pexels.com/photos/373290/pexels-photo-373290.jpeg?auto=compress&cs=tinysrgb&w=1600";

function Hero() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const textRef = useGsapFadeIn({ delay: 0.05 });
  const imageRef = useGsapFadeIn({ delay: 0.22 });

  const t = content.home.hero;

  return (
    <section className="page-grid" style={{ marginBottom: "3.5rem", marginTop: "0.5rem" }}>
      <div ref={textRef}>
        <p
          className="section-kicker"
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "999px",
              background: "var(--tokyo-red)",
              boxShadow: "0 0 12px rgba(230,0,46,0.9)",
            }}
          />
          {t.badge[language]}
        </p>
        <h1
          style={{
            fontSize: "clamp(2.2rem, 4vw, 2.9rem)",
            lineHeight: 1.1,
            margin: "0.4rem 0 0.9rem",
            letterSpacing: "0.01em",
          }}
        >
          {t.title[language]}
        </h1>
        <p
          style={{
            fontSize: "0.98rem",
            maxWidth: "36rem",
            color: "rgba(231,231,247,0.85)",
            marginBottom: "1.5rem",
          }}
        >
          {t.subtitle[language]}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", marginBottom: "1rem" }}>
          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate("/form")}
          >
            <span className="pulse" />
            <span>{t.ctaPrimary[language]}</span>
          </button>
          <button
            type="button"
            className="primary-btn outline"
            onClick={() =>
              document
                .getElementById("reasons-section")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          >
            {t.ctaSecondary[language]}
          </button>
        </div>
      </div>

      <div ref={imageRef}>
        <div
          className="glass-panel"
          style={{
            overflow: "hidden",
            position: "relative",
            height: "100%",
            minHeight: "260px",
          }}
        >
          <img
            src={HERO_IMAGE}
            alt="Skyline nocturno de Tokio con neones"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: "scale(1.02)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.08) 0, transparent 45%), radial-gradient(circle at 90% 90%, rgba(255,46,159,0.3) 0, transparent 45%)",
              mixBlendMode: "screen",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "1rem",
              left: "1.1rem",
              padding: "0.6rem 0.9rem",
              borderRadius: "999px",
              background: "rgba(5,5,18,0.7)",
              border: "1px solid rgba(255,255,255,0.2)",
              fontSize: "0.75rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "999px",
                background:
                  "conic-gradient(from 150deg, #00d4ff, #ff2e9f, #e6002e, #fff, #00d4ff)",
              }}
            />
            <span>Tokyo / Shibuya Crossing</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;


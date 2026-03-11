import Hero from "../components/Hero.jsx";
import ReasonCard from "../components/ReasonCard.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { content } from "../i18n/content.js";
import { useGsapFadeIn } from "../hooks/useGsapFadeIn.js";

const REASONS_ICONS = {
  food: "🍜",
  culture: "⛩️",
  tech: "💾",
  night: "🌃",
};

const HIGHLIGHT_IMAGES = {
  shibuya:
    "https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=1200",
  asakusa:
    "https://images.pexels.com/photos/208820/pexels-photo-208820.jpeg?auto=compress&cs=tinysrgb&w=1200",
  odaiba:
    "https://images.pexels.com/photos/210547/pexels-photo-210547.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

function Home() {
  const { language } = useLanguage();
  const reasonsRef = useGsapFadeIn({ delay: 0.1 });
  const highlightsRef = useGsapFadeIn({ delay: 0.15 });
  const imprescindibleRef = useGsapFadeIn({ delay: 0.16 });
  const ctaRef = useGsapFadeIn({ delay: 0.18 });

  const t = content.home;

  return (
    <div>
      <Hero />

      <section
        id="reasons-section"
        ref={reasonsRef}
        style={{ marginBottom: "3rem" }}
      >
        <p className="section-kicker">{t.reasons.kicker[language]}</p>
        <h2 className="section-title">{t.reasons.title[language]}</h2>
        <p className="section-subtitle" style={{ maxWidth: "34rem" }}>
          {t.reasons.subtitle[language]}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "1.2rem",
            marginTop: "1.3rem",
          }}
        >
          {t.reasons.items.map((item) => (
            <ReasonCard
              key={item.id}
              icon={REASONS_ICONS[item.id]}
              title={item.title[language]}
              description={item.description[language]}
              accent={
                item.id === "food"
                  ? "rgba(255,46,159,1)"
                  : item.id === "tech"
                    ? "rgba(0,212,255,1)"
                    : "rgba(255,255,255,0.9)"
              }
            />
          ))}
        </div>
      </section>

      <section ref={highlightsRef} style={{ marginBottom: "3.2rem" }}>
        <p className="section-kicker">{t.highlights.kicker[language]}</p>
        <h2 className="section-title">{t.highlights.title[language]}</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.2rem",
            marginTop: "1.3rem",
          }}
        >
          {t.highlights.cards.map((card) => (
            <article
              key={card.id}
              className="glass-panel"
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                flexDirection: "column",
                minHeight: "240px",
              }}
            >
              <div style={{ position: "relative", height: "160px", overflow: "hidden" }}>
                <img
                  src={HIGHLIGHT_IMAGES[card.id]}
                  alt={card.title[language]}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: "scale(1.03)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(2,1,10,0.75), transparent 55%)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "0.9rem",
                    bottom: "0.7rem",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                  }}
                >
                  {card.title[language]}
                </span>
              </div>
              <div style={{ padding: "0.95rem 1rem 1.05rem" }}>
                <p
                  style={{
                    fontSize: "0.86rem",
                    margin: 0,
                    color: "rgba(231,231,247,0.85)",
                  }}
                >
                  {card.description[language]}
                </p>
                <p
                  style={{
                    margin: "0.5rem 0 0",
                    fontSize: "0.78rem",
                    opacity: 0.75,
                  }}
                >
                  {card.tag[language]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="imprescindible-section"
        ref={imprescindibleRef}
        style={{ marginBottom: "3.2rem" }}
      >
        <p className="section-kicker">{t.imprescindible.kicker[language]}</p>
        <h2 className="section-title">{t.imprescindible.title[language]}</h2>
        <p className="section-subtitle" style={{ maxWidth: "36rem" }}>
          {t.imprescindible.subtitle[language]}
        </p>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            marginTop: "1.5rem",
          }}
        >
          {t.imprescindible.items.map((item, index) => (
            <article
              key={item.id}
              className="glass-panel"
              style={{
                padding: "1.35rem 1.5rem",
                borderRadius: "18px",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "10px",
                    background: "rgba(255,46,159,0.2)",
                    border: "1px solid rgba(255,46,159,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {index + 1}
                </span>
                <div style={{ flex: "1", minWidth: 0 }}>
                  <h3
                    style={{
                      fontSize: "1.05rem",
                      margin: "0 0 0.4rem",
                      fontWeight: 600,
                    }}
                  >
                    {item.title[language]}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      margin: 0,
                      color: "rgba(231,231,247,0.88)",
                      lineHeight: 1.55,
                    }}
                  >
                    {item.description[language]}
                  </p>
                  <p
                    style={{
                      margin: "0.6rem 0 0",
                      fontSize: "0.82rem",
                      color: "rgba(255,46,159,0.95)",
                      fontStyle: "italic",
                    }}
                  >
                    {item.tip[language]}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section ref={ctaRef}>
        <div
          className="glass-panel"
          style={{
            padding: "1.4rem 1.5rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "1.4rem",
                margin: "0 0 0.3rem",
              }}
            >
              {t.cta.title[language]}
            </h2>
            <p
              style={{
                fontSize: "0.9rem",
                margin: 0,
                color: "rgba(231,231,247,0.85)",
              }}
            >
              {t.cta.subtitle[language]}
            </p>
          </div>
          <a href="/form">
            <button type="button" className="primary-btn">
              <span className="pulse" />
              <span>{t.cta.button[language]}</span>
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Home;


import { Link, NavLink, useLocation } from "react-router-dom";
import LanguageToggle from "./LanguageToggle.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { content } from "../i18n/content.js";

function Layout({ children }) {
  const { language } = useLanguage();
  const location = useLocation();

  const t = content.layout[language];

  return (
    <div className="app-shell">
      <header
        className="glass-panel"
        style={{
          position: "fixed",
          insetInline: 0,
          top: 0,
          zIndex: 20,
          backdropFilter: "blur(18px)",
        }}
      >
        <div
          style={{
            maxWidth: "1120px",
            margin: "0 auto",
            padding: "0.8rem 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.5rem",
          }}
        >
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "999px",
                background:
                  "conic-gradient(from 160deg, #fff, #ff2e9f, #e6002e, #00d4ff, #fff)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 18px rgba(255,255,255,0.45)",
              }}
            >
              <span
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "999px",
                  background: "#02010a",
                }}
              />
            </span>
            <span>Visit Tokyo</span>
          </Link>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
            }}
          >
            <NavLink
              to="/"
              style={({ isActive }) => ({
                fontSize: "0.85rem",
                opacity: isActive ? 1 : 0.75,
                position: "relative",
              })}
            >
              {t.navHome}
            </NavLink>
            <NavLink
              to="/form"
              style={({ isActive }) => ({
                fontSize: "0.85rem",
                opacity: isActive ? 1 : 0.75,
                position: "relative",
              })}
            >
              {t.navPlan}
            </NavLink>
            <div style={{ display: "none", alignItems: "center" }} />
          </nav>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <p
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                opacity: 0.7,
                display: "none",
              }}
            >
              {t.navTagline}
            </p>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="app-main">{children}</main>

      <footer
        style={{
          padding: "1.5rem",
          textAlign: "center",
          fontSize: "0.8rem",
          color: "rgba(230,230,245,0.7)",
        }}
      >
        <span>{t.footerCopy}</span>
        <span style={{ opacity: 0.6 }}> · </span>
        <span>{t.footerNote}</span>
        <span style={{ display: "block", marginTop: "0.3rem", opacity: 0.55 }}>
          {location.pathname === "/form" ? t.footerFormHint : t.footerHomeHint}
        </span>
      </footer>
    </div>
  );
}

export default Layout;


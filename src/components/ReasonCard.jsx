import { useGsapFadeIn } from "../hooks/useGsapFadeIn.js";

function ReasonCard({ icon, title, description, accent }) {
  const ref = useGsapFadeIn({ duration: 0.75 });

  return (
    <article
      ref={ref}
      className="glass-panel"
      style={{
        padding: "1.1rem 1.2rem",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "0.4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.12,
          background: `radial-gradient(circle at 0 0, ${accent} 0, transparent 45%)`,
          pointerEvents: "none",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "12px",
            background: "rgba(5,5,18,0.9)",
            border: "1px solid rgba(255,255,255,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.1rem",
          }}
        >
          {icon}
        </div>
        <h3
          style={{
            fontSize: "0.95rem",
            margin: 0,
            fontWeight: 600,
          }}
        >
          {title}
        </h3>
      </div>
      <p
        style={{
          fontSize: "0.86rem",
          margin: 0,
          color: "rgba(231,231,247,0.8)",
        }}
      >
        {description}
      </p>
    </article>
  );
}

export default ReasonCard;


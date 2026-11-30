import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Scene3Impact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.8 },
  });

  const cardsSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, mass: 0.85 },
  });

  const badgesSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 14, mass: 0.85 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070c18",
        color: "#f8fafc",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 60px",
        overflow: "hidden",
      }}
    >
      {/* Background ambient lighting */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, rgba(2, 132, 199, 0.08) 50%, transparent 70%)",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(70px)",
        }}
      />

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 40,
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [-20, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "6px 18px",
            background: "rgba(16, 185, 129, 0.15)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            borderRadius: 9999,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 2,
            color: "#34d399",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          MEASURABLE CLINICAL IMPACT & TECH STACK
        </div>
        <h2 style={{ fontSize: 56, fontWeight: 900, margin: 0, letterSpacing: -1 }}>
          Engineered for Speed, Accuracy & Safety
        </h2>
      </div>

      {/* 4 Impact Stat Cards */}
      <div
        style={{
          display: "flex",
          gap: 24,
          marginBottom: 50,
          opacity: cardsSpring,
          transform: `translateY(${interpolate(cardsSpring, [0, 1], [30, 0])}px)`,
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            width: 280,
            padding: "24px 20px",
            background: "#0f172a",
            borderRadius: 20,
            border: "1px solid rgba(56, 189, 248, 0.3)",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ fontSize: 48, fontWeight: 900, color: "#38bdf8", marginBottom: 6 }}>
            &lt; 30s
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#f8fafc", marginBottom: 4 }}>
            Total Prescription Time
          </div>
          <div style={{ fontSize: 14, color: "#94a3b8" }}>
            Down from 90–120s manual handwriting (60%+ faster)
          </div>
        </div>

        {/* Card 2 */}
        <div
          style={{
            width: 280,
            padding: "24px 20px",
            background: "#0f172a",
            borderRadius: 20,
            border: "1px solid rgba(34, 197, 94, 0.3)",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ fontSize: 48, fontWeight: 900, color: "#4ade80", marginBottom: 6 }}>
            440+
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#f8fafc", marginBottom: 4 }}>
            Indian Medicines
          </div>
          <div style={{ fontSize: 14, color: "#94a3b8" }}>
            Recognized brands, generics, & dosage schedules
          </div>
        </div>

        {/* Card 3 */}
        <div
          style={{
            width: 280,
            padding: "24px 20px",
            background: "#0f172a",
            borderRadius: 20,
            border: "1px solid rgba(234, 179, 8, 0.3)",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ fontSize: 48, fontWeight: 900, color: "#facc15", marginBottom: 6 }}>
            100%
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#f8fafc", marginBottom: 4 }}>
            Doctor Supervised
          </div>
          <div style={{ fontSize: 14, color: "#94a3b8" }}>
            Mandatory clinician review & digital sign-off
          </div>
        </div>

        {/* Card 4 */}
        <div
          style={{
            width: 280,
            padding: "24px 20px",
            background: "#0f172a",
            borderRadius: 20,
            border: "1px solid rgba(168, 85, 247, 0.3)",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ fontSize: 48, fontWeight: 900, color: "#c084fc", marginBottom: 6 }}>
            135
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#f8fafc", marginBottom: 4 }}>
            Backend Unit Tests
          </div>
          <div style={{ fontSize: 14, color: "#94a3b8" }}>
            100% passing test suite across clinical safety routes
          </div>
        </div>
      </div>

      {/* Tech Stack Badges Grid */}
      <div
        style={{
          width: 1200,
          background: "rgba(15, 23, 42, 0.6)",
          padding: "24px 32px",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.08)",
          opacity: badgesSpring,
          transform: `translateY(${interpolate(badgesSpring, [0, 1], [30, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: "#64748b",
            textTransform: "uppercase",
            letterSpacing: 1.5,
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Production Tech Stack & Zero-Cost Architecture
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
          {[
            { label: "Web Speech API (en-IN)", cat: "Voice AI" },
            { label: "Wispr Flow / Whisper", cat: "Speech STT" },
            { label: "FastAPI & Python 3.11", cat: "Backend" },
            { label: "Deterministic Parser", cat: "NLP Engine" },
            { label: "Local SQLite / JSON Formulary", cat: "Database" },
            { label: "ReportLab / Native Print PDF", cat: "Generation" },
            { label: "Docker & Compose", cat: "DevOps" },
            { label: "Pytest (135 Tests)", cat: "Verification" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 18px",
                background: "#1e293b",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: 12,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: "#38bdf8", background: "rgba(56, 189, 248, 0.15)", padding: "2px 8px", borderRadius: 4 }}>
                {item.cat}
              </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#f1f5f9" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs
  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.8 },
  });

  const titleSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, mass: 0.8 },
  });

  const cardsSpring = spring({
    frame: frame - 55,
    fps,
    config: { damping: 14, mass: 0.9 },
  });

  // Pulse effect on mic icon
  const pulse = Math.sin(frame / 6) * 0.08 + 1;

  // Background glow movement
  const glowX = interpolate(frame, [0, 240], [30, 70]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090d16",
        color: "#f8fafc",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background radial glows */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(14, 165, 233, 0.18) 0%, rgba(15, 118, 110, 0.08) 40%, transparent 70%)`,
          top: "10%",
          left: `${glowX}%`,
          transform: "translate(-50%, -50%)",
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(239, 68, 68, 0.12) 0%, transparent 70%)`,
          bottom: "5%",
          right: "15%",
          filter: "blur(80px)",
        }}
      />

      {/* Top Hackathon Tag */}
      <div
        style={{
          opacity: interpolate(frame, [0, 15], [0, 1]),
          transform: `translateY(${interpolate(frame, [0, 15], [-20, 0])}px)`,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "8px 20px",
          background: "rgba(14, 165, 233, 0.12)",
          border: "1px solid rgba(14, 165, 233, 0.35)",
          borderRadius: 9999,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 2,
          color: "#38bdf8",
          textTransform: "uppercase",
          marginBottom: 30,
        }}
      >
        <span>🇮🇳 Scaler Build for Bharat · Healthcare Track</span>
      </div>

      {/* Hero Brand Title */}
      <div
        style={{
          transform: `scale(${logoSpring})`,
          opacity: logoSpring,
          display: "flex",
          alignItems: "center",
          gap: 24,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 24,
            background: "linear-gradient(135deg, #0284c7, #0f766e)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 42,
            boxShadow: "0 0 40px rgba(14, 165, 233, 0.5)",
            transform: `scale(${pulse})`,
          }}
        >
          🎙️
        </div>
        <h1
          style={{
            fontSize: 84,
            fontWeight: 900,
            letterSpacing: -2,
            margin: 0,
            background: "linear-gradient(135deg, #ffffff 40%, #94a3b8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Voice<span style={{ color: "#38bdf8", WebkitTextFillColor: "#38bdf8" }}>Rx</span>
        </h1>
      </div>

      {/* Tagline */}
      <p
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [30, 0])}px)`,
          fontSize: 32,
          fontWeight: 500,
          color: "#94a3b8",
          margin: 0,
          marginBottom: 60,
          textAlign: "center",
          maxWidth: 960,
          lineHeight: 1.4,
        }}
      >
        AI-Powered Voice-First Prescription Automation for Indian Healthcare
      </p>

      {/* Problem Comparison Cards */}
      <div
        style={{
          display: "flex",
          gap: 32,
          opacity: cardsSpring,
          transform: `translateY(${interpolate(cardsSpring, [0, 1], [50, 0])}px)`,
        }}
      >
        {/* Pain Card 1 */}
        <div
          style={{
            width: 320,
            padding: "24px 28px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(239, 68, 68, 0.35)",
            borderRadius: 20,
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 12 }}>⏳</div>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: "#f87171", margin: 0, marginBottom: 8 }}>
            Heavy OPD Rush
          </h3>
          <p style={{ fontSize: 16, color: "#94a3b8", margin: 0, lineHeight: 1.5 }}>
            Doctors examine 60–100 patients daily. 50% of consultation time is wasted on manual paper writing.
          </p>
        </div>

        {/* Pain Card 2 */}
        <div
          style={{
            width: 320,
            padding: "24px 28px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(245, 158, 11, 0.35)",
            borderRadius: 20,
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 12 }}>✍️</div>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: "#fbbf24", margin: 0, marginBottom: 8 }}>
            Illegible Handwriting
          </h3>
          <p style={{ fontSize: 16, color: "#94a3b8", margin: 0, lineHeight: 1.5 }}>
            Medical stores misread sound-alike drug names, risking critical dispensing errors.
          </p>
        </div>

        {/* Pain Card 3 */}
        <div
          style={{
            width: 320,
            padding: "24px 28px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            borderRadius: 20,
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 12 }}>⚡</div>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: "#38bdf8", margin: 0, marginBottom: 8 }}>
            The VoiceRx Solution
          </h3>
          <p style={{ fontSize: 16, color: "#cbd5e1", margin: 0, lineHeight: 1.5 }}>
            Speak naturally. Verify against 440+ Indian medicines. Generate a structured PDF in 30 seconds.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

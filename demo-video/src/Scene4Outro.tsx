import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Scene4Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.8 },
  });

  const contentSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, mass: 0.85 },
  });

  const pulse = Math.sin(frame / 6) * 0.06 + 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060913",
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
      {/* Background glow circle */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.22) 0%, rgba(15, 118, 110, 0.1) 40%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(80px)",
        }}
      />

      {/* Main Logo & Title */}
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
            width: 90,
            height: 90,
            borderRadius: 26,
            background: "linear-gradient(135deg, #0284c7, #0f766e)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 46,
            boxShadow: "0 0 50px rgba(14, 165, 233, 0.6)",
            transform: `scale(${pulse})`,
          }}
        >
          🎙️
        </div>
        <h1
          style={{
            fontSize: 92,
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
          fontSize: 34,
          fontWeight: 600,
          color: "#e2e8f0",
          margin: 0,
          marginBottom: 40,
          textAlign: "center",
          opacity: contentSpring,
          transform: `translateY(${interpolate(contentSpring, [0, 1], [20, 0])}px)`,
        }}
      >
        Transforming OPD Consultations Across Bharat with Voice AI
      </p>

      {/* Highlights Pill Row */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 50,
          opacity: contentSpring,
          transform: `translateY(${interpolate(contentSpring, [0, 1], [30, 0])}px)`,
        }}
      >
        <div
          style={{
            padding: "12px 24px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            borderRadius: 14,
            fontSize: 18,
            fontWeight: 700,
            color: "#38bdf8",
          }}
        >
          ✓ 100% Doctor Controlled
        </div>
        <div
          style={{
            padding: "12px 24px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(34, 197, 94, 0.3)",
            borderRadius: 14,
            fontSize: 18,
            fontWeight: 700,
            color: "#4ade80",
          }}
        >
          ✓ Zero-Cost Local Voice Web API
        </div>
        <div
          style={{
            padding: "12px 24px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(234, 179, 8, 0.3)",
            borderRadius: 14,
            fontSize: 18,
            fontWeight: 700,
            color: "#facc15",
          }}
        >
          ✓ ABDM-Ready Digital Prescriptions
        </div>
      </div>

      {/* Hackathon Badge Bottom Banner */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          padding: "16px 36px",
          background: "linear-gradient(135deg, rgba(14, 165, 233, 0.15), rgba(15, 118, 110, 0.15))",
          border: "1px solid rgba(56, 189, 248, 0.4)",
          borderRadius: 20,
          opacity: contentSpring,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, color: "#f8fafc", letterSpacing: 1 }}>
          BUILT FOR SCALER HACKATHON · BUILD FOR BHARAT
        </div>
        <div style={{ fontSize: 15, color: "#94a3b8" }}>
          Round 1 · Voice-First Healthcare Innovation Track
        </div>
      </div>
    </AbsoluteFill>
  );
};

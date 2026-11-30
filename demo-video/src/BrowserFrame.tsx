import React from "react";
import { OffthreadVideo, staticFile } from "remotion";

interface BrowserFrameProps {
  videoSrc: string;
  urlBar: string;
  captionTitle: string;
  captionDesc: string;
  stepNumber: string;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  videoSrc,
  urlBar,
  captionTitle,
  captionDesc,
  stepNumber,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: "30px 60px",
      }}
    >
      {/* Top Floating Step Badge & Context Captions */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: 1540,
          marginBottom: 18,
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              padding: "6px 16px",
              background: "linear-gradient(135deg, #0284c7, #0f766e)",
              color: "#ffffff",
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 1,
              boxShadow: "0 0 20px rgba(14, 165, 233, 0.4)",
            }}
          >
            {stepNumber}
          </div>
          <div>
            <h3 style={{ fontSize: 26, fontWeight: 800, color: "#f8fafc", margin: 0 }}>
              {captionTitle}
            </h3>
            <p style={{ fontSize: 16, color: "#94a3b8", margin: 0 }}>
              {captionDesc}
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            background: "rgba(16, 185, 129, 0.15)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            borderRadius: 9999,
            fontSize: 14,
            fontWeight: 700,
            color: "#34d399",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#10b981",
              boxShadow: "0 0 10px #10b981",
            }}
          />
          LIVE PRODUCT RECORDING (http://127.0.0.1:8000)
        </div>
      </div>

      {/* Browser Window Mockup */}
      <div
        style={{
          width: 1540,
          height: 840,
          background: "#0f172a",
          borderRadius: 20,
          border: "1px solid rgba(148, 163, 184, 0.25)",
          boxShadow: "0 30px 80px -20px rgba(0, 0, 0, 0.9)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Browser Top Navigation Bar */}
        <div
          style={{
            height: 48,
            background: "#1e293b",
            display: "flex",
            alignItems: "center",
            padding: "0 18px",
            gap: 16,
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {/* Traffic Lights */}
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#eab308" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#22c55e" }} />
          </div>

          {/* URL Search Pill */}
          <div
            style={{
              flex: 1,
              maxWidth: 600,
              height: 32,
              background: "#090e1a",
              borderRadius: 8,
              border: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              fontSize: 13,
              fontFamily: "monospace",
              color: "#64748b",
              gap: 8,
            }}
          >
            <span style={{ color: "#10b981" }}>🔒</span>
            <span>{urlBar}</span>
          </div>

          <div style={{ fontSize: 13, color: "#64748b", fontWeight: 600 }}>
            VoiceRx Clinic Workstation
          </div>
        </div>

        {/* Browser Viewport with Real Video */}
        <div style={{ flex: 1, position: "relative", background: "#020617" }}>
          <OffthreadVideo
            src={staticFile(videoSrc)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    </div>
  );
};

import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Scene2Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 4 mini sub-phases inside 20s (600 frames total, 0 to 600):
  // Phase 1: 0 - 150 (Voice Dictation Studio)
  // Phase 2: 150 - 300 (Safety Engine & Indian Drug DB)
  // Phase 3: 300 - 450 (Real FastAPI Backend & Deterministic Parser Code)
  // Phase 4: 450 - 600 (Doctor Approval & PDF Letterhead)

  const activePhase = Math.floor(frame / 150);
  const phaseProgress = (frame % 150) / 150;

  const cardSpring = spring({
    frame: frame % 150,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070b14",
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
      {/* Dynamic Background Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />

      {/* Top Header Bar */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 30,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              padding: "6px 16px",
              background: "#0284c7",
              color: "#fff",
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            VOICERX STUDIO
          </div>
          <span style={{ fontSize: 20, color: "#94a3b8", fontWeight: 600 }}>
            Architecture & Live Feature Showcase
          </span>
        </div>

        {/* Phase Pill Indicators */}
        <div style={{ display: "flex", gap: 8 }}>
          {["1. Voice Dictation", "2. Indian Drug DB", "3. FastAPI Engine", "4. Clinic PDF"].map(
            (label, idx) => (
              <div
                key={label}
                style={{
                  padding: "6px 14px",
                  borderRadius: 20,
                  fontSize: 14,
                  fontWeight: 700,
                  background:
                    activePhase === idx ? "rgba(56, 189, 248, 0.2)" : "rgba(255,255,255,0.05)",
                  color: activePhase === idx ? "#38bdf8" : "#64748b",
                  border:
                    activePhase === idx
                      ? "1px solid #38bdf8"
                      : "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {label}
              </div>
            )
          )}
        </div>
      </div>

      {/* Main Feature Display Viewport */}
      <div
        style={{
          width: 1400,
          height: 720,
          background: "#0f172a",
          borderRadius: 24,
          border: "1px solid rgba(148, 163, 184, 0.2)",
          boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.8)",
          overflow: "hidden",
          position: "relative",
          display: "flex",
          transform: `scale(${interpolate(cardSpring, [0, 1], [0.96, 1])})`,
          opacity: cardSpring,
        }}
      >
        {/* SUB-PHASE 1: Voice Dictation Studio */}
        {activePhase === 0 && (
          <div style={{ display: "flex", width: "100%", height: "100%", padding: 36, gap: 32 }}>
            <div style={{ flex: 1.1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  background: "rgba(14, 165, 233, 0.15)",
                  color: "#38bdf8",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 700,
                  width: "fit-content",
                  marginBottom: 16,
                }}
              >
                VOICE CAPTURE · en-IN SPEECH ENGINE
              </div>
              <h2 style={{ fontSize: 38, fontWeight: 800, margin: 0, marginBottom: 16, lineHeight: 1.2 }}>
                Doctor Speaks Naturally in Indian English
              </h2>
              <p style={{ fontSize: 18, color: "#94a3b8", lineHeight: 1.6, marginBottom: 24 }}>
                Captures full OPD clinical dictation via Web Speech API or Wispr Flow with continuous Indian accent calibration.
              </p>

              {/* Live Voice Audio Waveform Simulator */}
              <div
                style={{
                  padding: "20px 24px",
                  background: "#1e293b",
                  borderRadius: 16,
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: "#ef4444",
                      boxShadow: "0 0 12px #ef4444",
                    }}
                  />
                  <span style={{ fontSize: 16, fontWeight: 700, color: "#38bdf8" }}>
                    LIVE DICTATION RECORDING...
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, height: 48 }}>
                  {Array.from({ length: 32 }).map((_, i) => {
                    const h = Math.abs(Math.sin((frame + i * 5) / 8)) * 36 + 6;
                    return (
                      <div
                        key={i}
                        style={{
                          width: 8,
                          height: `${h}px`,
                          background: "linear-gradient(to top, #0284c7, #38bdf8)",
                          borderRadius: 4,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Transcript Mock Card */}
            <div
              style={{
                flex: 1.3,
                background: "#1e293b",
                borderRadius: 20,
                padding: 28,
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#64748b", marginBottom: 12 }}>
                REAL-TIME TRANSCRIPTION STREAM
              </div>
              <div
                style={{
                  fontSize: 20,
                  color: "#f1f5f9",
                  lineHeight: 1.7,
                  fontFamily: "monospace",
                  background: "#0b1329",
                  padding: 20,
                  borderRadius: 12,
                  border: "1px solid rgba(56, 189, 248, 0.2)",
                  flex: 1,
                }}
              >
                <span style={{ color: "#38bdf8" }}>"Patient Ramesh Kumar, 45 male.</span> BP 130/85, Pulse 76.
                Complaining of high fever and severe headache for 2 days.
                <br /><br />
                <span style={{ color: "#4ade80" }}>Prescribing:</span><br />
                • Tab Dolo 650mg TDS for 3 days after food<br />
                • Tab Pantocid 40mg OD before breakfast for 5 days<br />
                • Tab Azithral 500mg OD for 3 days after dinner"
              </div>
            </div>
          </div>
        )}

        {/* SUB-PHASE 2: Indian Drug DB & Safety Badges */}
        {activePhase === 1 && (
          <div style={{ display: "flex", width: "100%", height: "100%", padding: 36, gap: 32 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  background: "rgba(34, 197, 94, 0.15)",
                  color: "#4ade80",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 700,
                  width: "fit-content",
                  marginBottom: 16,
                }}
              >
                CLINICAL SAFETY ENGINE
              </div>
              <h2 style={{ fontSize: 38, fontWeight: 800, margin: 0, marginBottom: 16, lineHeight: 1.2 }}>
                Indian Medicine Database Matching
              </h2>
              <p style={{ fontSize: 18, color: "#94a3b8", lineHeight: 1.6, marginBottom: 20 }}>
                Every spoken drug is checked against our verified catalog of 440+ Indian brands and generic salts.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 16 }}>
                  <span style={{ padding: "4px 10px", background: "#166534", color: "#86efac", borderRadius: 6, fontWeight: 700 }}>
                    🟢 GREEN
                  </span>
                  <span>Verified Match in Indian Formulary</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 16 }}>
                  <span style={{ padding: "4px 10px", background: "#854d0e", color: "#fef08a", borderRadius: 6, fontWeight: 700 }}>
                    🟡 YELLOW
                  </span>
                  <span>Formulation / Strength Variant Confirmation</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 16 }}>
                  <span style={{ padding: "4px 10px", background: "#991b1b", color: "#fca5a5", borderRadius: 6, fontWeight: 700 }}>
                    🔴 RED
                  </span>
                  <span>Unmatched / Sound-Alike Alert (Doctor Review Required)</span>
                </div>
              </div>
            </div>

            {/* Medicine Table Mockup */}
            <div
              style={{
                flex: 1.4,
                background: "#1e293b",
                borderRadius: 20,
                padding: 24,
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: "#f8fafc", marginBottom: 14 }}>
                EXTRACTED CLINICAL MEDICATION LIST
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {/* Row 1 */}
                <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", background: "#0f172a", borderRadius: 10, borderLeft: "4px solid #22c55e" }}>
                  <span style={{ flex: 2, fontWeight: 700, fontSize: 18, color: "#f8fafc" }}>Dolo 650 Tablet</span>
                  <span style={{ flex: 1, color: "#94a3b8" }}>Paracetamol 650mg</span>
                  <span style={{ flex: 1, color: "#38bdf8", fontWeight: 600 }}>1 - 0 - 1 (TDS)</span>
                  <span style={{ flex: 0.8, color: "#cbd5e1" }}>3 Days</span>
                  <span style={{ padding: "4px 10px", background: "rgba(34, 197, 94, 0.2)", color: "#4ade80", borderRadius: 6, fontWeight: 700, fontSize: 12 }}>
                    VERIFIED
                  </span>
                </div>
                {/* Row 2 */}
                <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", background: "#0f172a", borderRadius: 10, borderLeft: "4px solid #22c55e" }}>
                  <span style={{ flex: 2, fontWeight: 700, fontSize: 18, color: "#f8fafc" }}>Pantocid 40</span>
                  <span style={{ flex: 1, color: "#94a3b8" }}>Pantoprazole 40mg</span>
                  <span style={{ flex: 1, color: "#38bdf8", fontWeight: 600 }}>1 - 0 - 0 (OD)</span>
                  <span style={{ flex: 0.8, color: "#cbd5e1" }}>5 Days</span>
                  <span style={{ padding: "4px 10px", background: "rgba(34, 197, 94, 0.2)", color: "#4ade80", borderRadius: 6, fontWeight: 700, fontSize: 12 }}>
                    VERIFIED
                  </span>
                </div>
                {/* Row 3 */}
                <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", background: "#0f172a", borderRadius: 10, borderLeft: "4px solid #eab308" }}>
                  <span style={{ flex: 2, fontWeight: 700, fontSize: 18, color: "#f8fafc" }}>Azithral 500</span>
                  <span style={{ flex: 1, color: "#94a3b8" }}>Azithromycin 500mg</span>
                  <span style={{ flex: 1, color: "#38bdf8", fontWeight: 600 }}>0 - 0 - 1 (OD)</span>
                  <span style={{ flex: 0.8, color: "#cbd5e1" }}>3 Days</span>
                  <span style={{ padding: "4px 10px", background: "rgba(234, 179, 8, 0.2)", color: "#facc15", borderRadius: 6, fontWeight: 700, fontSize: 12 }}>
                    CONFIRM DOSE
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-PHASE 3: FastAPI Backend & Code Snippet */}
        {activePhase === 2 && (
          <div style={{ display: "flex", width: "100%", height: "100%", padding: 36, gap: 32 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  background: "rgba(168, 85, 247, 0.15)",
                  color: "#c084fc",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 700,
                  width: "fit-content",
                  marginBottom: 16,
                }}
              >
                PRODUCTION BACKEND & UNIT TESTS
              </div>
              <h2 style={{ fontSize: 38, fontWeight: 800, margin: 0, marginBottom: 16, lineHeight: 1.2 }}>
                Deterministic Clinical Engine in FastAPI
              </h2>
              <p style={{ fontSize: 18, color: "#94a3b8", lineHeight: 1.6, marginBottom: 20 }}>
                High-performance Python backend with 135 unit tests validating determinism, vitals extraction, and Sound-Alike (LASA) safety guards.
              </p>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ padding: "12px 18px", background: "#1e293b", borderRadius: 10, border: "1px solid #334155" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#38bdf8" }}>135 / 135</div>
                  <div style={{ fontSize: 13, color: "#94a3b8" }}>Passing Pytest Tests</div>
                </div>
                <div style={{ padding: "12px 18px", background: "#1e293b", borderRadius: 10, border: "1px solid #334155" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#4ade80" }}>&lt; 40ms</div>
                  <div style={{ fontSize: 13, color: "#94a3b8" }}>Deterministic Extraction</div>
                </div>
              </div>
            </div>

            {/* Code Snippet Card */}
            <div
              style={{
                flex: 1.4,
                background: "#080c17",
                borderRadius: 20,
                padding: 24,
                border: "1px solid rgba(168, 85, 247, 0.3)",
                display: "flex",
                flexDirection: "column",
                fontFamily: "monospace",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#eab308" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#22c55e" }} />
                <span style={{ fontSize: 14, color: "#64748b", marginLeft: 12 }}>
                  doctor_dictation/core/formulary.py
                </span>
              </div>
              <div style={{ fontSize: 16, color: "#e2e8f0", lineHeight: 1.7, flex: 1, overflow: "hidden" }}>
                <span style={{ color: "#c084fc" }}>async def</span>{" "}
                <span style={{ color: "#38bdf8" }}>verify_prescription_drugs</span>(dictation_text: str):<br />
                &nbsp;&nbsp;drugs = <span style={{ color: "#facc15" }}>extract_medications</span>(dictation_text)<br />
                &nbsp;&nbsp;verified = []<br />
                &nbsp;&nbsp;<span style={{ color: "#c084fc" }}>for</span> drug <span style={{ color: "#c084fc" }}>in</span> drugs:<br />
                &nbsp;&nbsp;&nbsp;&nbsp;match = formulary_db.<span style={{ color: "#38bdf8" }}>lookup_brand_or_salt</span>(drug.name)<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "#c084fc" }}>if</span> match.status == <span style={{ color: "#4ade80" }}>"GREEN"</span>:<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;verified.append(match.with_schedule(drug.schedule))<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "#c084fc" }}>elif</span> match.is_lasa_risk:<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;verified.append(match.flag_alert(<span style={{ color: "#f87171" }}>"SOUND_ALIKE_WARNING"</span>))<br />
                &nbsp;&nbsp;<span style={{ color: "#c084fc" }}>return</span> PrescriptionPlan(verified)
              </div>
            </div>
          </div>
        )}

        {/* SUB-PHASE 4: Doctor Approval & PDF Output */}
        {activePhase === 3 && (
          <div style={{ display: "flex", width: "100%", height: "100%", padding: 36, gap: 32 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  background: "rgba(56, 189, 248, 0.15)",
                  color: "#38bdf8",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 700,
                  width: "fit-content",
                  marginBottom: 16,
                }}
              >
                DIGITAL APPROVAL & LETTERHEAD PDF
              </div>
              <h2 style={{ fontSize: 38, fontWeight: 800, margin: 0, marginBottom: 16, lineHeight: 1.2 }}>
                Doctor Approves, Signs & Prints in Seconds
              </h2>
              <p style={{ fontSize: 18, color: "#94a3b8", lineHeight: 1.6, marginBottom: 20 }}>
                Doctors retain 100% legal control. Digital stamp seal, patient context, vitals, and clean print layout.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ padding: "10px 18px", background: "#0284c7", color: "#fff", borderRadius: 8, fontWeight: 700 }}>
                  ✓ Prescription Approved & Signed
                </div>
                <div style={{ padding: "10px 18px", background: "rgba(255,255,255,0.08)", color: "#cbd5e1", borderRadius: 8, fontWeight: 700 }}>
                  🖨️ Download / Print PDF
                </div>
              </div>
            </div>

            {/* Final Letterhead Mockup */}
            <div
              style={{
                flex: 1.4,
                background: "#ffffff",
                color: "#0f172a",
                borderRadius: 16,
                padding: 28,
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                fontFamily: "Arial, sans-serif",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #0f766e", paddingBottom: 12, marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#0f766e" }}>DR. ANANYA SHARMA, MBBS, MD</div>
                  <div style={{ fontSize: 13, color: "#475569" }}>Reg. No: MCI-2018-847291 · Senior Consultant Physician</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>APOLLO CLINIC BENGALURU</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Date: 30 Nov 2026 · OPD #8492</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 20, background: "#f8fafc", padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 13 }}>
                <span><b>Patient:</b> Ramesh Kumar (45 M)</span>
                <span><b>BP:</b> 130/85 mmHg</span>
                <span><b>Pulse:</b> 76 bpm</span>
                <span><b>Diagnosis:</b> Acute Febrile Illness</span>
              </div>

              <div style={{ fontSize: 16, fontWeight: 800, color: "#0284c7", marginBottom: 8 }}>℞ Rx Medications</div>
              <div style={{ fontSize: 13, lineHeight: 1.8, color: "#1e293b", flex: 1 }}>
                1. <b>Tab Dolo 650mg</b> — 1 tab TDS after meals × 3 days<br />
                2. <b>Tab Pantocid 40mg</b> — 1 tab OD before breakfast × 5 days<br />
                3. <b>Tab Azithral 500mg</b> — 1 tab OD at night × 3 days
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12 }}>
                <div style={{ padding: "6px 14px", border: "2px solid #0f766e", borderRadius: 8, color: "#0f766e", fontWeight: 800, fontSize: 12 }}>
                  ✓ DIGITALLY VERIFIED BY DOCTOR
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

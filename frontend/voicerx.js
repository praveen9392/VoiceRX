// VoiceRx — Autonomous Multi-View Controller & Patient Management Engine
// Scaler Build for Bharat
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // Master Patient Registry Database (State)
  let patients = [
    {
      id: "VRX-102",
      name: "Rahul Sharma",
      age: 45,
      gender: "Male",
      phone: "+91 98765 43210",
      complaint: "Acute fever, headache, bodyache since 2 days",
      diagnosis: "Acute Viral Pharyngitis with tension headache",
      status: "Consulting",
      regDate: "30-Nov-2026",
      vitals: { bp: "120/80", pulse: "72", temp: "99.0", spo2: "98", weight: "68" },
      medicines: [
        { name: "Paracetamol", strength: "500 mg", dose: "1-0-1", duration: "3 days", timing: "After food", status: "matched", matchLabel: "Matched (Dolo/PCM)" },
        { name: "Cetirizine", strength: "10 mg", dose: "1-0-0", duration: "3 days", timing: "At bedtime", status: "matched", matchLabel: "Matched (Indian DB)" }
      ]
    },
    {
      id: "VRX-103",
      name: "Priya Patel",
      age: 32,
      gender: "Female",
      phone: "+91 98220 54321",
      complaint: "Upper respiratory tract infection, dry cough",
      diagnosis: "Acute Bronchitis",
      status: "Waiting",
      regDate: "30-Nov-2026",
      vitals: { bp: "110/70", pulse: "76", temp: "98.4", spo2: "99", weight: "55" },
      medicines: [
        { name: "Azithral", strength: "500 mg", dose: "1-0-0", duration: "3 days", timing: "Before food", status: "matched", matchLabel: "Matched (Azithromycin)" },
        { name: "Dolo 650", strength: "650 mg", dose: "SOS", duration: "As needed", timing: "After food", status: "matched", matchLabel: "Matched (Paracetamol)" }
      ]
    },
    {
      id: "VRX-104",
      name: "R. Kumar",
      age: 58,
      gender: "Male",
      phone: "+91 98440 98765",
      complaint: "Right flank pain and burning micturition",
      diagnosis: "Right lower ureteric calculus (5 mm)",
      status: "Waiting",
      regDate: "29-Nov-2026",
      vitals: { bp: "130/85", pulse: "80", temp: "98.6", spo2: "97", weight: "74" },
      medicines: [
        { name: "Tamsulosin", strength: "0.4 mg", dose: "0-0-1", duration: "14 days", timing: "At bedtime", status: "matched", matchLabel: "Matched (Alpha Blocker)" },
        { name: "Deflazacort", strength: "6 mg", dose: "1-0-1", duration: "5 days", timing: "After food", status: "matched", matchLabel: "Matched (Steroid)" }
      ]
    },
    {
      id: "VRX-105",
      name: "Vikram Singh",
      age: 29,
      gender: "Male",
      phone: "+91 97110 44556",
      complaint: "Dental infection with swelling",
      diagnosis: "Periapical Abscess",
      status: "Waiting",
      regDate: "28-Nov-2026",
      vitals: { bp: "122/82", pulse: "74", temp: "98.8", spo2: "98", weight: "70" },
      medicines: [
        { name: "Amoxicillin", strength: "500 mg", dose: "1-0-1", duration: "5 days", timing: "After food", status: "matched", matchLabel: "Matched (Antibiotic)" },
        { name: "TestDrug-999", strength: "100 mg", dose: "1-0-0", duration: "3 days", timing: "After food", status: "unmatched", matchLabel: "Unmatched (Safety Check)" }
      ]
    }
  ];

  // Active Selected Patient
  let activePatient = patients[0];
  let currentActiveView = "dashboard";
  let approvedRx = true;

  // Indian Drug Catalog for Matching
  const VERIFIED_INDIAN_DRUGS = [
    { name: "Paracetamol", strengths: ["500 mg", "650 mg", "120 mg/5ml"] },
    { name: "Dolo 650", strengths: ["650 mg"] },
    { name: "Cetirizine", strengths: ["10 mg", "5 mg/5ml"] },
    { name: "Azithral", strengths: ["500 mg", "250 mg"] },
    { name: "Azithromycin", strengths: ["500 mg", "250 mg"] },
    { name: "Amoxicillin", strengths: ["500 mg", "250 mg"] },
    { name: "Augmentin 625", strengths: ["625 mg"] },
    { name: "Pan 40", strengths: ["40 mg"] },
    { name: "Pantocid", strengths: ["40 mg"] },
    { name: "Tamsulosin", strengths: ["0.4 mg"] },
    { name: "Deflazacort", strengths: ["6 mg"] },
    { name: "Montair-LC", strengths: ["10 mg/5 mg"] },
    { name: "Telma 40", strengths: ["40 mg", "20 mg"] },
    { name: "Metformin", strengths: ["500 mg", "1000 mg"] }
  ];

  function verifyMedicine(med) {
    const rawName = (med.name || "").trim().toLowerCase();
    const rawStrength = (med.strength || "").trim().toLowerCase();

    const found = VERIFIED_INDIAN_DRUGS.find(
      (d) => d.name.toLowerCase() === rawName || rawName.includes(d.name.toLowerCase()) || d.name.toLowerCase().includes(rawName)
    );

    if (!found) {
      return { status: "unmatched", label: "Unmatched (Safety Check)" };
    }

    const strengthMatch = found.strengths.some((s) => s.toLowerCase() === rawStrength || rawStrength.includes(s.toLowerCase()));

    if (strengthMatch) {
      return { status: "matched", label: "Matched (DB Verified)" };
    } else {
      return { status: "confirm", label: "Confirm (" + found.strengths.join(", ") + ")" };
    }
  }

  // View Switching Router
  function switchView(viewName) {
    currentActiveView = viewName;

    // Update Nav active classes
    $("navDashboard").classList.toggle("active", viewName === "dashboard");
    $("navPatients").classList.toggle("active", viewName === "patients");
    $("navConsultation").classList.toggle("active", viewName === "consultation");
    $("navPrescription").classList.toggle("active", viewName === "prescription");

    // Toggle views visibility
    $("viewDashboard").hidden = viewName !== "dashboard";
    $("viewPatients").hidden = viewName !== "patients";
    $("viewConsultation").hidden = viewName !== "consultation";
    $("viewPrescription").hidden = viewName !== "prescription";

    // Update Top Header titles
    if (viewName === "dashboard") {
      $("viewHeadingTitle").textContent = "Clinic Overview & Dashboard";
      $("viewHeadingSub").textContent = "Real-time appointments, patient queue, and clinical performance";
      renderDashboardQueue();
    } else if (viewName === "patients") {
      $("viewHeadingTitle").textContent = "Patient Directory & Master Registry";
      $("viewHeadingSub").textContent = "Search, register, and manage patient clinical histories";
      renderPatientDirectory();
    } else if (viewName === "consultation") {
      $("viewHeadingTitle").textContent = "Voice Consultation Studio";
      $("viewHeadingSub").textContent = `Active Patient: ${activePatient.name} (${activePatient.id}) · Live Speech Dictation`;
      renderConsultationView();
    } else if (viewName === "prescription") {
      $("viewHeadingTitle").textContent = "Digital Prescription Document";
      $("viewHeadingSub").textContent = `Prescription for ${activePatient.name} · Hospital Letterhead`;
      renderPrescriptionView();
    }
  }

  // Render Dashboard Patient Queue
  function renderDashboardQueue() {
    $("dashTotalPatients").textContent = (1248 + patients.length - 4).toLocaleString();
    $("dashTodayCount").textContent = patients.length;
    $("navPatientCount").textContent = patients.length;

    const tbody = $("todayQueueBody");
    tbody.innerHTML = "";

    patients.forEach((pt) => {
      const tr = document.createElement("tr");
      const badgeCls = pt.status === "Completed" ? "completed" : pt.status === "Consulting" ? "consulting" : "waiting";

      tr.innerHTML = `
        <td><strong style="color:#0284c7;">${pt.id}</strong></td>
        <td><strong>${pt.name}</strong></td>
        <td>${pt.age} Y / ${pt.gender}</td>
        <td>${pt.complaint}</td>
        <td><span class="badge-tag ${badgeCls}">${pt.status}</span></td>
        <td>
          <button type="button" class="btn btn-secondary btn-xs btn-consult-patient" data-id="${pt.id}">
            Start Dictation →
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".btn-consult-patient").forEach((b) => {
      b.addEventListener("click", () => {
        const pt = patients.find((p) => p.id === b.dataset.id);
        if (pt) selectPatientForConsultation(pt);
      });
    });
  }

  // Render Patient Directory Table
  function renderPatientDirectory(filterText = "") {
    const tbody = $("patientDirectoryBody");
    tbody.innerHTML = "";

    const filtered = patients.filter((p) => {
      if (!filterText) return true;
      const q = filterText.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.includes(q);
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:24px; color:#94a3b8;">No matching patients found in registry.</td></tr>`;
      return;
    }

    filtered.forEach((pt) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong style="color:#0284c7;">${pt.id}</strong></td>
        <td><strong>${pt.name}</strong></td>
        <td>${pt.age} Y / ${pt.gender}</td>
        <td>${pt.phone}</td>
        <td>${pt.complaint}</td>
        <td>${pt.regDate}</td>
        <td>
          <button type="button" class="btn btn-primary btn-xs btn-consult-patient" data-id="${pt.id}">
            Consult Now
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".btn-consult-patient").forEach((b) => {
      b.addEventListener("click", () => {
        const pt = patients.find((p) => p.id === b.dataset.id);
        if (pt) selectPatientForConsultation(pt);
      });
    });
  }

  // Select patient and launch Consultation
  function selectPatientForConsultation(pt) {
    activePatient = pt;
    switchView("consultation");
  }

  // Render Consultation View with Active Patient Data
  function renderConsultationView() {
    const initials = activePatient.name.split(" ").map((n) => n[0]).join("").toUpperCase();
    $("cPatientAvatar").textContent = initials || "PT";
    $("cPatientName").textContent = activePatient.name;
    $("cPatientMeta").textContent = `${activePatient.age} Y / ${activePatient.gender} · OP: ${activePatient.id}`;
    $("cPatientPhone").value = activePatient.phone;

    $("vBp").value = activePatient.vitals.bp || "120/80";
    $("vPulse").value = activePatient.vitals.pulse || "72";
    $("vTemp").value = activePatient.vitals.temp || "99.0";
    $("vSpo2").value = activePatient.vitals.spo2 || "98";
    $("vWeight").value = activePatient.vitals.weight || "68";

    $("cSymptoms").value = activePatient.complaint;
    $("cDiagnosis").value = activePatient.diagnosis || "Under Evaluation";

    renderMedRowsTable();
  }

  // Render Recognized Medicines Table in Consultation
  function renderMedRowsTable() {
    const tbody = $("medRowsBody");
    tbody.innerHTML = "";

    if (!activePatient.medicines || activePatient.medicines.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:18px; color:#94a3b8;">No medications added. Tap the microphone or click a sample scenario above.</td></tr>`;
      return;
    }

    activePatient.medicines.forEach((med, idx) => {
      const tr = document.createElement("tr");
      const badgeCls = med.status === "matched" ? "matched" : med.status === "confirm" ? "confirm" : "unmatched";

      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td><input type="text" class="form-input med-name" value="${med.name}" data-idx="${idx}" style="padding:4px 8px; font-weight:700;" /></td>
        <td><input type="text" class="form-input med-strength" value="${med.strength}" data-idx="${idx}" style="padding:4px 8px; width:80px;" /></td>
        <td><input type="text" class="form-input med-dose" value="${med.dose}" data-idx="${idx}" style="padding:4px 8px;" /></td>
        <td><input type="text" class="form-input med-duration" value="${med.duration}" data-idx="${idx}" style="padding:4px 8px; width:80px;" /></td>
        <td><span class="status-badge ${badgeCls}">${med.matchLabel || med.status}</span></td>
        <td><button type="button" class="btn btn-ghost btn-xs btn-del-med" data-idx="${idx}" style="color:#dc2626; font-weight:800;">✕</button></td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".med-name, .med-strength, .med-dose, .med-duration").forEach((input) => {
      input.addEventListener("change", (e) => {
        const idx = parseInt(e.target.dataset.idx, 10);
        if (e.target.classList.contains("med-name")) activePatient.medicines[idx].name = e.target.value;
        if (e.target.classList.contains("med-strength")) activePatient.medicines[idx].strength = e.target.value;
        if (e.target.classList.contains("med-dose")) activePatient.medicines[idx].dose = e.target.value;
        if (e.target.classList.contains("med-duration")) activePatient.medicines[idx].duration = e.target.value;

        const check = verifyMedicine(activePatient.medicines[idx]);
        activePatient.medicines[idx].status = check.status;
        activePatient.medicines[idx].matchLabel = check.label;
        renderMedRowsTable();
      });
    });

    tbody.querySelectorAll(".btn-del-med").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = parseInt(b.dataset.idx, 10);
        activePatient.medicines.splice(idx, 1);
        renderMedRowsTable();
      });
    });
  }

  // Render Full-Page Digital Prescription (View 4)
  function renderPrescriptionView() {
    $("rxPName").textContent = activePatient.name;
    $("rxPAgeSex").textContent = `${activePatient.age} Y / ${activePatient.gender}`;
    $("rxPOp").textContent = activePatient.id;
    $("rxPDate").textContent = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

    $("rxVitalsBp").textContent = `${$("vBp").value || "120/80"} mmHg`;
    $("rxVitalsPulse").textContent = `${$("vPulse").value || "72"} /min`;
    $("rxVitalsTemp").textContent = `${$("vTemp").value || "99.0"} °F`;
    $("rxVitalsSpo2").textContent = `${$("vSpo2").value || "98"} %`;
    $("rxVitalsWeight").textContent = `${$("vWeight").value || "68"} kg`;

    $("rxDiagnosisText").textContent = `${$("cDiagnosis").value || activePatient.diagnosis}. (Complaints: ${$("cSymptoms").value || activePatient.complaint})`;

    const tbody = $("rxPrintMedBody");
    tbody.innerHTML = "";

    if (!activePatient.medicines || activePatient.medicines.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:16px; color:#94a3b8;">No medicines prescribed.</td></tr>`;
      return;
    }

    activePatient.medicines.forEach((m, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${i + 1}</td>
        <td><strong>${m.name.toUpperCase()}</strong> ${m.strength}</td>
        <td>${m.dose}</td>
        <td>${m.duration}</td>
        <td>${m.timing || "After food"}</td>
      `;
      tbody.appendChild(tr);
    });

    const stamp = $("rxApprovalStamp");
    if (approvedRx) {
      stamp.textContent = "APPROVED BY DOCTOR";
      stamp.className = "sign-stamp approved";
    } else {
      stamp.textContent = "DRAFT - PENDING APPROVAL";
      stamp.className = "sign-stamp";
      stamp.style.color = "#d97706";
      stamp.style.borderColor = "#d97706";
    }
  }

  // Parse Voice Dictation (FastAPI Backend + Local Lexicon Matching)
  async function parseConsultationTranscript(text) {
    if (!text || !text.trim()) return;

    try {
      const res = await fetch("/api/format", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text })
      });

      if (res.ok) {
        const data = await res.json();
        const s = data.structured || {};

        if (s.patientName) {
          activePatient.name = s.patientName;
          $("cPatientName").textContent = s.patientName;
        }
        if (s.vitals) {
          if (s.vitals.bp) $("vBp").value = s.vitals.bp;
          if (s.vitals.pulse) $("vPulse").value = s.vitals.pulse.replace("/min", "");
          if (s.vitals.temp) $("vTemp").value = s.vitals.temp;
          if (s.vitals.spo2) $("vSpo2").value = s.vitals.spo2.replace("%", "");
          if (s.vitals.weight) $("vWeight").value = s.vitals.weight.replace("kg", "");
        }
        if (s.complaints && s.complaints.length) {
          $("cSymptoms").value = s.complaints.join("; ");
          activePatient.complaint = $("cSymptoms").value;
        }
        if (s.diagnosis && s.diagnosis.length) {
          $("cDiagnosis").value = s.diagnosis.join("; ");
          activePatient.diagnosis = $("cDiagnosis").value;
        }

        if (s.rx && s.rx.length) {
          activePatient.medicines = s.rx.map((r) => {
            const check = verifyMedicine(r);
            return {
              name: r.name || "Unknown",
              strength: r.strength || "",
              dose: r.dose || "1-0-0",
              duration: r.duration || "3 days",
              timing: r.timing || "After food",
              status: r.status === "verified" ? "matched" : check.status,
              matchLabel: r.status === "verified" ? "Matched (Indian DB)" : check.label
            };
          });
        }
      }
    } catch (err) {
      console.warn("Backend API formatting error, fallback in place:", err);
    }

    renderMedRowsTable();
  }

  // Voice Recording (Web Speech API)
  let recording = false;
  let timerInterval = null;
  let seconds = 0;
  let recognizer = null;

  if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
    const SpeechClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognizer = new SpeechClass();
    recognizer.continuous = true;
    recognizer.interimResults = true;
    recognizer.lang = "en-IN";

    recognizer.onresult = (e) => {
      let str = "";
      for (let i = 0; i < e.results.length; i++) {
        str += e.results[i][0].transcript + " ";
      }
      $("transcriptTextarea").value = str.trim();
    };
  }

  function toggleVoiceRecording() {
    if (!recording) {
      recording = true;
      seconds = 0;
      $("micBtn").classList.add("recording");
      $("micStateLabel").textContent = "Listening... Dictate consultation";
      $("micWave").hidden = false;

      if (recognizer) {
        try { recognizer.start(); } catch {}
      }

      timerInterval = setInterval(() => {
        seconds++;
        const m = String(Math.floor(seconds / 60)).padStart(2, "0");
        const s = String(seconds % 60).padStart(2, "0");
        $("micTimer").textContent = `${m}:${s}`;
      }, 1000);
    } else {
      recording = false;
      $("micBtn").classList.remove("recording");
      $("micStateLabel").textContent = "Processing dictation...";
      $("micWave").hidden = true;
      clearInterval(timerInterval);

      if (recognizer) {
        try { recognizer.stop(); } catch {}
      }

      const text = $("transcriptTextarea").value;
      parseConsultationTranscript(text).finally(() => {
        $("micStateLabel").textContent = "Tap to Dictate Prescription";
      });
    }
  }

  // Initialize Event Listeners
  function init() {
    // Navigation items
    $("navDashboard").addEventListener("click", () => switchView("dashboard"));
    $("navPatients").addEventListener("click", () => switchView("patients"));
    $("navConsultation").addEventListener("click", () => switchView("consultation"));
    $("navPrescription").addEventListener("click", () => switchView("prescription"));

    $("btnStartVoiceConsult").addEventListener("click", () => switchView("consultation"));
    $("btnBannerStartDictate").addEventListener("click", () => switchView("consultation"));
    $("btnBackToConsult").addEventListener("click", () => switchView("consultation"));

    // ADD PATIENT MODAL DIALOG (CRITICAL FIX)
    const openAddPatient = () => {
      const nextId = "VRX-" + (100 + patients.length + 1);
      $("newPtOp").value = nextId;
      $("newPtName").value = "";
      $("newPtAge").value = "";
      $("newPtPhone").value = "";
      $("newPtComplaint").value = "";
      $("modalAddPatient").showModal();
    };

    $("btnQuickAddPatient").addEventListener("click", openAddPatient);
    $("btnOpenAddPatientModal").addEventListener("click", openAddPatient);

    $("btnClosePatientModal").addEventListener("click", () => $("modalAddPatient").close());
    $("btnCancelAddPatient").addEventListener("click", () => $("modalAddPatient").close());

    // Submit Add Patient Form
    $("formAddPatient").addEventListener("submit", (e) => {
      e.preventDefault();
      const newPt = {
        id: $("newPtOp").value.trim() || ("VRX-" + Math.floor(100 + Math.random() * 900)),
        name: $("newPtName").value.trim(),
        age: parseInt($("newPtAge").value, 10) || 30,
        gender: $("newPtGender").value,
        phone: $("newPtPhone").value.trim(),
        complaint: $("newPtComplaint").value.trim() || "Routine Checkup",
        diagnosis: "Under Evaluation",
        status: "Waiting",
        regDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        vitals: { bp: "120/80", pulse: "72", temp: "98.6", spo2: "98", weight: "65" },
        medicines: []
      };

      // Add to master patient database
      patients.unshift(newPt);
      $("modalAddPatient").close();

      // Automatically launch consultation for newly added patient
      selectPatientForConsultation(newPt);
    });

    // Patient Directory Search filter
    $("patientSearchInput").addEventListener("input", (e) => {
      renderPatientDirectory(e.target.value.trim());
    });

    // Voice Hero & Transcript Actions
    $("micBtn").addEventListener("click", toggleVoiceRecording);
    $("btnProcessVoice").addEventListener("click", () => {
      parseConsultationTranscript($("transcriptTextarea").value);
    });
    $("btnClearTranscript").addEventListener("click", () => {
      $("transcriptTextarea").value = "";
    });

    // Demonstration Scenarios
    $("scenFever").addEventListener("click", () => {
      const txt = "Patient has acute fever and headache since two days. Prescribe Paracetamol 500 mg, one tablet twice daily for three days. Also prescribe Cetirizine 10 mg, one tablet at night for three days.";
      $("transcriptTextarea").value = txt;
      parseConsultationTranscript(txt);
    });

    $("scenInfection").addEventListener("click", () => {
      const txt = "Patient has upper respiratory infection and dry cough. Prescribe Azithral 500 mg, one tablet once daily before food for three days. Also prescribe Dolo 650, one tablet as needed for body pain.";
      $("transcriptTextarea").value = txt;
      parseConsultationTranscript(txt);
    });

    $("scenUnmatched").addEventListener("click", () => {
      const txt = "Patient has dental infection. Prescribe Amoxicillin 500 mg, one capsule twice daily for five days. Also prescribe TestDrug-999 100 mg, one tablet daily.";
      $("transcriptTextarea").value = txt;
      parseConsultationTranscript(txt);
    });

    // Add Medicine Row Manually
    $("btnAddMedRow").addEventListener("click", () => {
      activePatient.medicines.push({
        name: "New Medicine",
        strength: "500 mg",
        dose: "1-0-1",
        duration: "3 days",
        timing: "After food",
        status: "confirm",
        matchLabel: "Manual Entry"
      });
      renderMedRowsTable();
    });

    // Generate & Print Prescription
    $("btnGenerateRxFromConsult").addEventListener("click", () => {
      switchView("prescription");
    });

    $("btnApprovePrescription").addEventListener("click", () => {
      approvedRx = true;
      renderPrescriptionView();
      alert("✓ Prescription approved and digitally signed by Dr. Ramesh Sharma.");
    });

    $("btnPrintPrescription").addEventListener("click", () => {
      window.print();
    });

    // Doctor Profile Settings Modal
    $("btnOpenDocSettings").addEventListener("click", () => $("modalDocSettings").showModal());
    $("btnCloseDocSettings").addEventListener("click", () => $("modalDocSettings").close());

    $("formDocSettings").addEventListener("submit", (e) => {
      e.preventDefault();
      const docName = $("setDocName").value;
      const docQual = $("setDocQual").value;
      const clinicName = $("setClinicName").value;
      const clinicAddr = $("setClinicAddr").value;

      $("sideDocName").textContent = docName;
      $("sideClinicName").textContent = clinicName;
      $("rxDocTitle").textContent = docName;
      $("rxDocQualTitle").textContent = docQual;
      $("rxClinicTitle").textContent = clinicName.toUpperCase();
      $("rxClinicAddr").textContent = clinicAddr;
      $("rxSignDocName").textContent = docName + ", MD";

      $("modalDocSettings").close();
    });

    // Initial render
    switchView("dashboard");
  }

  window.addEventListener("DOMContentLoaded", init);
})();

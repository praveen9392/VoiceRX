import { chromium } from "playwright";
import path from "path";
import fs from "fs";

async function recordComprehensiveLiveWalkthrough() {
  const outputDir = path.resolve("./public/recordings");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log("Launching Chromium for live recording...");
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: {
      dir: outputDir,
      size: { width: 1920, height: 1080 },
    },
  });

  const page = await context.newPage();
  console.log("Navigating to VoiceRx at http://127.0.0.1:8000...");
  await page.goto("http://127.0.0.1:8000", { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);

  // ACT 1: Doctor Dashboard Overview (12 seconds)
  console.log("Act 1: Dashboard metrics and queue...");
  await page.mouse.move(500, 320, { steps: 20 });
  await page.waitForTimeout(2000);
  await page.mouse.move(960, 480, { steps: 20 });
  await page.waitForTimeout(2000);
  await page.mouse.move(1400, 320, { steps: 20 });
  await page.waitForTimeout(2500);

  // ACT 2: Patient Directory & Registering New Patient (18 seconds)
  console.log("Act 2: Opening Patient Directory...");
  await page.click('a[data-view="patients"]');
  await page.waitForTimeout(2500);

  console.log("Opening Add Patient Modal with #btnOpenAddPatientModal...");
  await page.click("#btnOpenAddPatientModal");
  await page.waitForTimeout(1500);

  console.log("Typing patient details into modal...");
  await page.fill("#newPtName", "Vikramaditya Sharma");
  await page.waitForTimeout(600);
  await page.fill("#newPtAge", "48");
  await page.waitForTimeout(600);
  await page.selectOption("#newPtGender", "Male");
  await page.waitForTimeout(600);
  await page.fill("#newPtPhone", "+91 98765 43210");
  await page.waitForTimeout(600);
  await page.fill("#newPtComplaint", "Acute Pharyngitis & Mild Bronchitis");
  await page.waitForTimeout(1500);

  console.log("Submitting new patient form...");
  await page.click('#modalAddPatient button[type="submit"]');
  await page.waitForTimeout(3000);

  // ACT 3: Voice Consultation Studio & Live Dictation Presets (25 seconds)
  console.log("Act 3: Navigating to Voice Consultation Studio...");
  await page.click('a[data-view="consultation"]');
  await page.waitForTimeout(2500);

  // Demonstrate Scenario 1: Fever & Infection
  console.log("Selecting Demo Preset 1 (Fever & Infection)...");
  const scenarioBtns = await page.$$(".demo-scenarios-bar button");
  if (scenarioBtns.length > 0) {
    await scenarioBtns[0].click();
    await page.waitForTimeout(3500);
  }

  // Smooth scroll down to inspect medication matches
  console.log("Reviewing parsed Indian medicines...");
  await page.evaluate(() => {
    window.scrollBy({ top: 400, behavior: "smooth" });
  });
  await page.waitForTimeout(3000);

  // Demonstrate Scenario 2: Diabetes & Hypertension (Chronic OPD)
  if (scenarioBtns.length > 1) {
    console.log("Selecting Demo Preset 2 (Diabetes & Hypertension)...");
    await page.evaluate(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    await page.waitForTimeout(1200);
    await scenarioBtns[1].click();
    await page.waitForTimeout(3500);

    // Scroll down to examine safety badges
    await page.evaluate(() => {
      window.scrollBy({ top: 400, behavior: "smooth" });
    });
    await page.waitForTimeout(3000);
  }

  // Doctor Approval Action
  console.log("Approving prescription with digital stamp...");
  const approveBtn = await page.$("#btnApproveRx");
  if (approveBtn) {
    await approveBtn.click();
    await page.waitForTimeout(2500);
  }

  // ACT 4: Digital Prescription Letterhead & Print Layout (18 seconds)
  console.log("Act 4: Reviewing Digital Prescription Letterhead...");
  await page.click('a[data-view="prescription"]');
  await page.waitForTimeout(3000);

  // Scroll down letterhead
  await page.evaluate(() => {
    window.scrollBy({ top: 320, behavior: "smooth" });
  });
  await page.waitForTimeout(3000);
  await page.evaluate(() => {
    window.scrollBy({ top: 320, behavior: "smooth" });
  });
  await page.waitForTimeout(3500);

  console.log("Finishing recording session...");
  await page.close();
  await context.close();
  await browser.close();

  // Find recorded webm file and save
  const files = fs.readdirSync(outputDir).filter(f => f.endsWith(".webm") && f !== "live-walkthrough.webm");
  if (files.length > 0) {
    const latest = files[files.length - 1];
    const target = path.join(outputDir, "live-walkthrough.webm");
    if (fs.existsSync(target)) fs.unlinkSync(target);
    fs.renameSync(path.join(outputDir, latest), target);
    console.log(`Comprehensive walkthrough saved to: ${target}`);
  }
}

recordComprehensiveLiveWalkthrough().catch(err => {
  console.error("Recording failed:", err);
  process.exit(1);
});

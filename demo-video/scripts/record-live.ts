import { chromium } from "playwright";
import path from "path";
import fs from "fs";

async function recordLiveWalkthrough() {
  const outputDir = path.resolve("./public/recordings");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log("Launching Chromium with video recording at 1920x1080...");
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
  console.log("Navigating to live VoiceRx frontend at http://127.0.0.1:8000...");
  await page.goto("http://127.0.0.1:8000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  // ACT 1: Explore Dashboard (0-15s)
  console.log("Act 1: Dashboard overview...");
  await page.mouse.move(960, 400, { steps: 20 });
  await page.waitForTimeout(2000);

  // ACT 2: Patient Directory & Add Patient Modal (15-35s)
  console.log("Act 2: Patient Registry & Add Patient Modal...");
  await page.click('a[data-view="patients"]');
  await page.waitForTimeout(2000);

  // Click Add Patient Button
  const addBtn = await page.$("#btnOpenAddPatient");
  if (addBtn) {
    await addBtn.click();
    await page.waitForTimeout(1500);

    // Fill form
    await page.fill("#inpPatName", "Vikramaditya Sharma");
    await page.waitForTimeout(500);
    await page.fill("#inpPatAge", "48");
    await page.waitForTimeout(500);
    await page.selectOption("#selPatGender", "M");
    await page.waitForTimeout(500);
    await page.fill("#inpPatPhone", "9876543210");
    await page.waitForTimeout(500);
    await page.fill("#inpPatDiagnosis", "Acute Pharyngitis & Mild Bronchitis");
    await page.waitForTimeout(1500);

    // Save Patient
    await page.click('#modalAddPatient button[type="submit"]');
    await page.waitForTimeout(2500);
  }

  // ACT 3: Consultation Studio & Voice Demo Scenarios (35-65s)
  console.log("Act 3: Voice Consultation Studio & Clinical Dictation...");
  await page.click('a[data-view="consultation"]');
  await page.waitForTimeout(2000);

  // Load Demonstration Scenario 1 (Dolo, Pantocid, Azithral)
  console.log("Loading Fever & Infection Preset...");
  const scenarioBtns = await page.$$(".demo-scenarios-bar button");
  if (scenarioBtns.length > 0) {
    await scenarioBtns[0].click();
    await page.waitForTimeout(3000);
  }

  // Scroll to review recognized medicines table
  await page.evaluate(() => {
    window.scrollBy({ top: 400, behavior: "smooth" });
  });
  await page.waitForTimeout(2500);

  // Load Scenario 2 (Diabetes & Hypertension: Metformin, Telmisartan)
  if (scenarioBtns.length > 1) {
    console.log("Loading Diabetes & Hypertension Preset...");
    await scenarioBtns[1].click();
    await page.waitForTimeout(3000);
  }

  // Scroll down to examine safety badges
  await page.evaluate(() => {
    window.scrollBy({ top: 350, behavior: "smooth" });
  });
  await page.waitForTimeout(3000);

  // Click Approve Prescription Button
  console.log("Approving prescription...");
  const approveBtn = await page.$("#btnApproveRx");
  if (approveBtn) {
    await approveBtn.click();
    await page.waitForTimeout(2000);
  }

  // ACT 4: Letterhead PDF View & Print Preview (65-75s)
  console.log("Act 4: Digital Prescription Letterhead...");
  await page.click('a[data-view="prescription"]');
  await page.waitForTimeout(2000);

  // Smooth scroll through official prescription letterhead
  await page.evaluate(() => {
    window.scrollBy({ top: 300, behavior: "smooth" });
  });
  await page.waitForTimeout(2500);
  await page.evaluate(() => {
    window.scrollBy({ top: 300, behavior: "smooth" });
  });
  await page.waitForTimeout(2500);

  console.log("Finished recording walkthrough. Closing browser context...");
  await page.close();
  await context.close();
  await browser.close();

  // Find recorded file and rename
  const files = fs.readdirSync(outputDir).filter(f => f.endsWith(".webm"));
  if (files.length > 0) {
    const latest = files[files.length - 1];
    const target = path.join(outputDir, "live-walkthrough.webm");
    if (fs.existsSync(target)) fs.unlinkSync(target);
    fs.renameSync(path.join(outputDir, latest), target);
    console.log(`Live walkthrough successfully recorded to: ${target}`);
  }
}

recordLiveWalkthrough().catch(err => {
  console.error("Recording error:", err);
  process.exit(1);
});

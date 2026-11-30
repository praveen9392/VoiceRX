import { chromium } from "playwright";
import path from "path";
import fs from "fs";

async function recordSeparateClips() {
  const outputDir = path.resolve("./public/recordings");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });

  // 1. CLIP 1: Dashboard & Queue Overview (15s)
  console.log("Recording Clip 1: Dashboard...");
  {
    const ctx = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      recordVideo: { dir: outputDir, size: { width: 1920, height: 1080 } },
    });
    const page = await ctx.newPage();
    await page.goto("http://127.0.0.1:8000", { waitUntil: "networkidle" });
    await page.waitForTimeout(2000);

    // Subtle pointer inspection
    await page.mouse.move(450, 220, { steps: 30 });
    await page.waitForTimeout(3000);
    await page.mouse.move(700, 480, { steps: 30 });
    await page.waitForTimeout(3000);
    await page.mouse.move(1400, 300, { steps: 30 });
    await page.waitForTimeout(4000);

    await page.close();
    await ctx.close();
  }

  // 2. CLIP 2: Patient Registration Modal (20s)
  console.log("Recording Clip 2: Patient Registry & Modal...");
  {
    const ctx = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      recordVideo: { dir: outputDir, size: { width: 1920, height: 1080 } },
    });
    const page = await ctx.newPage();
    await page.goto("http://127.0.0.1:8000", { waitUntil: "networkidle" });
    await page.waitForTimeout(2000);

    await page.click('a[data-view="patients"]');
    await page.waitForTimeout(2500);

    await page.click("#btnOpenAddPatientModal");
    await page.waitForTimeout(2000);

    await page.fill("#newPtName", "Vikramaditya Sharma");
    await page.waitForTimeout(1000);
    await page.fill("#newPtAge", "48");
    await page.waitForTimeout(1000);
    await page.selectOption("#newPtGender", "Male");
    await page.waitForTimeout(1000);
    await page.fill("#newPtPhone", "+91 98765 43210");
    await page.waitForTimeout(1000);
    await page.fill("#newPtComplaint", "High fever, body ache, acute pharyngitis");
    await page.waitForTimeout(2500);

    await page.click('#modalAddPatient button[type="submit"]');
    await page.waitForTimeout(4000);

    await page.close();
    await ctx.close();
  }

  // 3. CLIP 3: Voice Consultation Studio & Live Drug Parsing (25s)
  console.log("Recording Clip 3: Voice Consultation Studio...");
  {
    const ctx = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      recordVideo: { dir: outputDir, size: { width: 1920, height: 1080 } },
    });
    const page = await ctx.newPage();
    await page.goto("http://127.0.0.1:8000", { waitUntil: "networkidle" });
    await page.waitForTimeout(2000);

    await page.click('a[data-view="consultation"]');
    await page.waitForTimeout(3000);

    // Scenario 1: Fever & Infection
    const scenarioBtns = await page.$$(".demo-scenarios-bar button");
    if (scenarioBtns.length > 0) {
      await scenarioBtns[0].click();
      await page.waitForTimeout(4500);
    }

    // Scroll to examine recognized Indian medicines
    await page.evaluate(() => {
      window.scrollBy({ top: 420, behavior: "smooth" });
    });
    await page.waitForTimeout(4000);

    // Scenario 2: Diabetes & Hypertension
    if (scenarioBtns.length > 1) {
      await page.evaluate(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      await page.waitForTimeout(1500);
      await scenarioBtns[1].click();
      await page.waitForTimeout(4500);

      await page.evaluate(() => {
        window.scrollBy({ top: 420, behavior: "smooth" });
      });
      await page.waitForTimeout(4000);
    }

    // Approve Rx
    const approveBtn = await page.$("#btnApproveRx");
    if (approveBtn) {
      await approveBtn.click();
      await page.waitForTimeout(3000);
    }

    await page.close();
    await ctx.close();
  }

  // 4. CLIP 4: Digital Prescription Letterhead & Verification Seal (15s)
  console.log("Recording Clip 4: Prescription Letterhead...");
  {
    const ctx = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      recordVideo: { dir: outputDir, size: { width: 1920, height: 1080 } },
    });
    const page = await ctx.newPage();
    await page.goto("http://127.0.0.1:8000", { waitUntil: "networkidle" });
    await page.waitForTimeout(2000);

    // Ensure prescription is approved first
    await page.click('a[data-view="consultation"]');
    await page.waitForTimeout(1000);
    const scenarioBtns = await page.$$(".demo-scenarios-bar button");
    if (scenarioBtns.length > 0) {
      await scenarioBtns[0].click();
      await page.waitForTimeout(1500);
    }
    const approveBtn = await page.$("#btnApproveRx");
    if (approveBtn) {
      await approveBtn.click();
      await page.waitForTimeout(1500);
    }

    // Switch to Prescription View
    await page.click('a[data-view="prescription"]');
    await page.waitForTimeout(3000);

    await page.evaluate(() => {
      window.scrollBy({ top: 320, behavior: "smooth" });
    });
    await page.waitForTimeout(4000);
    await page.evaluate(() => {
      window.scrollBy({ top: 320, behavior: "smooth" });
    });
    await page.waitForTimeout(4000);

    await page.close();
    await ctx.close();
  }

  await browser.close();
  console.log("All clips recorded successfully!");
}

recordSeparateClips().catch(err => {
  console.error("Recording error:", err);
  process.exit(1);
});

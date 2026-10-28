const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const projectsListFile = "/tmp/projects_list.json";

if (!fs.existsSync(projectsListFile)) {
  console.error("Missing /tmp/projects_list.json");
  process.exit(1);
}

const projects = JSON.parse(fs.readFileSync(projectsListFile, "utf8"));
console.log(`🚀 Starting screenshot capture for ${projects.length} projects...`);

const tempPng = "/tmp/capture_temp.png";

let successCount = 0;
let failCount = 0;

for (let i = 0; i < projects.length; i++) {
  const p = projects[i];
  const targetDir = path.join(__dirname, "..", "public", "projects", p.slug);
  const targetJpg = path.join(targetDir, "cover.jpg");

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Si ya existe y es de tamaño mayor a 30KB, omitimos o actualizamos
  if (fs.existsSync(targetJpg) && fs.statSync(targetJpg).size > 30000 && (p.slug === "delify" || p.slug === "evanhub")) {
    console.log(`[${i + 1}/${projects.length}] ✓ ${p.slug} already exists (${(fs.statSync(targetJpg).size / 1024).toFixed(0)} KB)`);
    successCount++;
    continue;
  }

  if (!p.liveUrl) {
    console.log(`[${i + 1}/${projects.length}] ⚠ No liveUrl for ${p.slug}, skipping.`);
    continue;
  }

  console.log(`[${i + 1}/${projects.length}] 📸 Capturing ${p.slug} from ${p.liveUrl}...`);

  try {
    if (fs.existsSync(tempPng)) {
      fs.unlinkSync(tempPng);
    }

    // Ejecuta Chrome headless con timeout de 15 segundos
    const chromeCmd = `"${CHROME}" --headless=new --screenshot="${tempPng}" --window-size=1440,900 --hide-scrollbars --virtual-time-budget=7000 "${p.liveUrl}"`;
    execSync(chromeCmd, { timeout: 18000, stdio: "ignore" });

    if (fs.existsSync(tempPng) && fs.statSync(tempPng).size > 5000) {
      // Optimizar a JPEG con sips (max 1200px width, 85% quality)
      const sipsCmd = `sips -s format jpeg -s formatOptions 85 -Z 1200 "${tempPng}" --out "${targetJpg}"`;
      execSync(sipsCmd, { stdio: "ignore" });

      const finalSize = (fs.statSync(targetJpg).size / 1024).toFixed(0);
      console.log(`  -> Saved ${p.slug}/cover.jpg (${finalSize} KB)`);
      successCount++;
    } else {
      throw new Error("Screenshot output empty or missing");
    }
  } catch (err) {
    console.warn(`  -> ❌ Failed to capture ${p.slug}: ${err.message || "Timeout"}`);
    failCount++;
  }
}

console.log("\n=================================");
console.log(`Capture complete! Success: ${successCount}, Failed: ${failCount}`);
console.log("=================================");

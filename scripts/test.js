const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const requiredFiles = [
  "index.html",
  "src/styles.css",
  "src/app.js",
  "scripts/build.js",
  "scripts/serve.js"
];

const failures = [];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    failures.push(`Missing required file: ${file}`);
  }
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "src", "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "src", "styles.css"), "utf8");

for (const token of [
  "Three-Axis RAG Governance Lab",
  "scenarioSelect",
  "radarCanvas",
  "exportButton",
  "Classroom-only demonstration",
  "Community-only archive",
  "Controlled public portal",
  "Government pilot deployment",
  "Public web deployment",
  "deploymentInfo",
  "deploymentComparisonBody",
  "Deployment Comparison / 部署情境比較",
  "受限研究環境",
  "公開網路部署"
]) {
  if (!html.includes(token)) failures.push(`index.html missing token: ${token}`);
}

for (const token of [
  "Authority and Consent",
  "Context and Cultural Integrity",
  "Benefit and Accountability",
  "publicWeb",
  "sensitiveRisk",
  "missingProtocolRisk",
  "Critical exposure",
  "deploymentComparisonOrder",
  "renderDeploymentComparison",
  "getDeploymentRisk",
  "getReviewBreakdown"
]) {
  if (!js.includes(token)) failures.push(`src/app.js missing axis: ${token}`);
}

for (const token of [
  ".workspace",
  ".summary-strip",
  ".deployment-info",
  ".comparison-table",
  ".selected-row",
  ".exposure-badge.critical",
  "@media (max-width: 720px)"
]) {
  if (!css.includes(token)) failures.push(`src/styles.css missing rule: ${token}`);
}

new Function(js.replace("exportBrief();", ""));

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Static validation passed");

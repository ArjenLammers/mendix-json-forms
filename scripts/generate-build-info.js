const fs = require("fs");
const path = require("path");
const pkg = require("../package.json");

const now = new Date();
const pad = (n, len = 2) => String(n).padStart(len, "0");
const buildTimestamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
const buildNumber = `${pkg.version}+${buildTimestamp}`;

const content = `// Auto-generated — do not edit
export const BUILD_NUMBER = "${buildNumber}";
`;

const outPath = path.join(__dirname, "..", "src", "buildInfo.ts");
fs.writeFileSync(outPath, content, "utf-8");

console.log(`\n  🔨 Build: ${buildNumber}\n`);

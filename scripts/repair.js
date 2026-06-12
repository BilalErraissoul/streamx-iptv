/**
 * Full local repair — fixes corrupted .next cache (common on OneDrive).
 * Usage: npm run repair
 */
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function rm(dir) {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log("  removed:", path.relative(root, dir));
  } catch {
    /* ignore */
  }
}

console.log("\n[repair] Stopping dev server on port 3000...");
try {
  require("./kill-port.js");
} catch {
  /* ignore */
}

console.log("[repair] Clearing caches...");
rm(path.join(root, ".next"));
rm(path.join(root, "node_modules", ".cache"));

console.log("[repair] Done. Run: npm run dev\n");

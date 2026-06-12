/** Kill process listening on a port (Windows dev helper) */
const { execSync } = require("child_process");
const port = process.argv[2] || "3000";
try {
  if (process.platform === "win32") {
    const out = execSync(
      `netstat -ano | findstr :${port}`,
      { encoding: "utf8", stdio: ["pipe", "pipe", "ignore"] }
    );
    const pids = new Set();
    for (const line of out.split("\n")) {
      const m = line.trim().match(/\s(\d+)\s*$/);
      if (m) pids.add(m[1]);
    }
    for (const pid of pids) {
      try {
        execSync(`taskkill /F /PID ${pid}`, { stdio: "ignore" });
      } catch {
        /* ignore */
      }
    }
  }
} catch {
  /* port not in use */
}

import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const bin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const args = process.argv
  .slice(2)
  .filter((a) => a !== "--strictPort")
  .map((a) => (a === "--host" ? "--hostname" : a));
const dev = spawn(process.execPath, [bin, "dev", "--webpack", ...args], {
  stdio: "inherit",
});
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => dev.kill(signal));
dev.on("exit", (code) => process.exit(code ?? 0));

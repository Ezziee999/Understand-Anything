#!/usr/bin/env node
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const candidates =
  process.platform === "win32"
    ? [
        { command: "pnpm.cmd", args },
        { command: "corepack.cmd", args: ["pnpm", ...args] },
        { command: "corepack", args: ["pnpm", ...args] },
      ]
    : [
        { command: "pnpm", args },
        { command: "corepack", args: ["pnpm", ...args] },
      ];

for (const candidate of candidates) {
  const result = spawnSync(candidate.command, candidate.args, {
    stdio: "inherit",
  });

  if (result.error?.code === "ENOENT") {
    continue;
  }

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }

  process.exit(result.status ?? 0);
}

console.error(
  "Error: Cannot find pnpm or corepack. Install Node.js >= 22 with Corepack, or pnpm >= 10.",
);
process.exit(1);

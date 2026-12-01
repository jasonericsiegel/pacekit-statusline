#!/usr/bin/env node

const { spawnSync } = require("node:child_process");
const { join, sep } = require("node:path");

const installer = join(__dirname, "install.sh").split(sep).join("/");
const result = spawnSync("bash", [installer, ...process.argv.slice(2)], { stdio: "inherit" });

if (result.error) {
  console.error(`Pacekit could not start bash. ${result.error.message}`);
}
process.exitCode = result.status ?? 1;

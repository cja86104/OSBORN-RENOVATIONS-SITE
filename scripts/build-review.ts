import { spawn } from "node:child_process";

/**
 * Builds the local navigation review (build-review/), which adds /review/navigation.
 * Works the same in PowerShell and Linux because the environment is set here, not in the shell.
 */
const child = spawn("react-router build", {
  shell: true,
  stdio: "inherit",
  env: { ...process.env, OSBORN_REVIEW_BUILD: "1" },
});

child.on("error", (error) => {
  console.error(`Could not start the review build: ${error.message}`);
  process.exitCode = 1;
});

child.on("exit", (code, signal) => {
  if (signal !== null) {
    console.error(`The review build was stopped by ${signal}.`);
    process.exitCode = 1;
    return;
  }
  process.exitCode = code ?? 1;
});

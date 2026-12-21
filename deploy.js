// Deploys the chatbot to the vjsdev-chat Lambda:
//   1. uploads index.js + profile.js
//   2. sets the timeout to 29s (API Gateway's max) so the model chain has room
//   3. merges the keys below from .env into the Lambda's environment variables
// Usage: aws login && npm run deploy

const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const FUNCTION = "vjsdev-chat";
const REGION = "ap-south-1";
const SYNCED_KEYS = ["GEMINI_API_KEY", "GROQ_API_KEY", "GEMINI_MODELS", "GROQ_MODELS"];

const aws = (...args) =>
  execFileSync("aws", [...args, "--function-name", FUNCTION, "--region", REGION, "--output", "json"], {
    encoding: "utf8",
  });

const zip = path.join(os.tmpdir(), `vjsdev-chat-${Date.now()}.zip`);
execFileSync("zip", ["-q", "-j", zip, "index.js", "profile.js"], { cwd: __dirname });

try {
  console.log("Uploading code...");
  aws("lambda", "update-function-code", "--zip-file", `fileb://${zip}`);
  execFileSync("aws", ["lambda", "wait", "function-updated", "--function-name", FUNCTION, "--region", REGION]);

  const current = JSON.parse(aws("lambda", "get-function-configuration")).Environment?.Variables || {};
  const local = {};
  for (const line of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && SYNCED_KEYS.includes(m[1]) && m[2]) local[m[1]] = m[2];
  }
  const merged = { ...current, ...local };
  delete merged.HF_API_KEY; // no longer used

  console.log(`Setting timeout=29s and env vars: ${Object.keys(merged).join(", ")}`);
  aws(
    "lambda",
    "update-function-configuration",
    "--timeout",
    "29",
    "--environment",
    JSON.stringify({ Variables: merged })
  );
  execFileSync("aws", ["lambda", "wait", "function-updated", "--function-name", FUNCTION, "--region", REGION]);
  console.log("Deployed.");
} finally {
  fs.rmSync(zip, { force: true });
}

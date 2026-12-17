#!/usr/bin/env node
/**
 * Writes js/contact-endpoint.js from CONTACT_FORM_ENDPOINT (.env or env var).
 * Do not commit the output. GitHub Actions injects it on deploy using CONTACT_FORM_ENDPOINT.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env");
const outPath = path.join(root, "js", "contact-endpoint.js");

function parseEnv(text) {
  const out = {};
  for (const line of text.split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i === -1) continue;
    const key = t.slice(0, i).trim();
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

let endpoint = process.env.CONTACT_FORM_ENDPOINT || "";
if (!endpoint && fs.existsSync(envPath)) {
  endpoint = parseEnv(fs.readFileSync(envPath, "utf8")).CONTACT_FORM_ENDPOINT || "";
}

const body =
  "/* Local only — do not commit. Production: deploy workflow + CONTACT_FORM_ENDPOINT secret. */\n" +
  "window.SITE_CONTACT_FORM_ACTION = " +
  JSON.stringify(endpoint) +
  ";\n";

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, body, "utf8");

if (!endpoint) {
  console.warn(
    "Warning: CONTACT_FORM_ENDPOINT is empty. Contact form will not submit until you set it in .env or GitHub Actions secrets."
  );
  process.exit(0);
}

console.log("Wrote js/contact-endpoint.js");
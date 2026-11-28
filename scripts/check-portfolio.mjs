import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const index = await readFile(path.join(root, "index.html"), "utf8");
const legacy = await readFile(path.join(root, "samuel-emeka-portfolio.html"), "utf8");

const checks = [
  ["legacy page matches production entry point", index === legacy],
  ["portfolio sections are present", ["id=\"about\"", "id=\"skills\"", "id=\"experience\"", "id=\"project\"", "id=\"pow\"", "id=\"contact\""].every((s) => index.includes(s))],
  ["Telegram contact is present", index.includes('href="https://t.me/Imbrokenwrld"')],
  ["email contact is present", index.includes('href="mailto:samyneil440@gmail.com"')],
  ["current phone contact is present", index.includes('href="tel:+2347037659273"')],
  ["removed phone numbers stay absent", !index.includes("07055383541") && !index.includes("+2349137488828")],
  ["SEO metadata is present", index.includes('name="description"') && index.includes('rel="canonical"') && index.includes('property="og:title"')],
  ["lightbox supports keyboard dismissal", index.includes('event.key === "Escape"') && index.includes('event.key === "Enter"')],
  ["screenshots defer offscreen loading", (index.match(/loading="lazy" decoding="async"/g) || []).length >= 3],
  ["screenshot payload is not duplicated in data attributes", !index.includes('data-img="data:image/jpeg;base64,')],
];

let failed = 0;
for (const [label, passed] of checks) {
  console.log(`${passed ? "PASS" : "FAIL"}  ${label}`);
  if (!passed) failed++;
}
console.log(`\n${checks.length - failed}/${checks.length} checks passed.`);
if (failed) process.exitCode = 1;

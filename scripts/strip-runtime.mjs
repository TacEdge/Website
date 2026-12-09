// Post-build: remove the Next.js client runtime from the exported HTML.
// The site is a single static screen with no interactive components, so
// hydration adds ~340 KB of JavaScript and does nothing. Links, the
// demonstration button and all metadata are plain HTML and keep working.
// Structured data (application/ld+json) is kept.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "out";
const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "_next" ? [] : htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });

for (const file of htmlFiles(root)) {
  const before = readFileSync(file, "utf8");
  const after = before
    // External runtime chunks
    .replace(/<script\b[^>]*\bsrc="[^"]*\/_next\/static\/chunks\/[^"]*"[^>]*><\/script>/g, "")
    // Inline flight-data scripts (attribute-less <script> only)
    .replace(/<script>[\s\S]*?<\/script>/g, "")
    // Script preloads
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "");
  writeFileSync(file, after);
  console.log(`strip-runtime: ${file} ${before.length} -> ${after.length} bytes`);
}

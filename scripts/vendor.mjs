// Kopiert Schriften und die Excel-Bibliothek in www/vendor, damit die App offline läuft.
import { mkdirSync, copyFileSync } from "node:fs";
const out = "www/vendor";
mkdirSync(out, { recursive: true });
const files = [
  "node_modules/xlsx/dist/xlsx.full.min.js",
  ...["400", "500", "600"].map(w => `node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`),
  ...["500", "700"].map(w => `node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-${w}-normal.woff2`),
];
for (const f of files) copyFileSync(f, `${out}/${f.split("/").pop()}`);
console.log(`${files.length} Dateien nach ${out} kopiert`);

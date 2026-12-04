import { copyFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist", "public");
await mkdir(path.join(output, "shops"), { recursive: true });
await copyFile(path.join(output, "index.html"), path.join(output, "shops", "index.html"));
await writeFile(path.join(output, ".nojekyll"), "");
console.log("GitHub Pages entry points ready: / and /shops/.");

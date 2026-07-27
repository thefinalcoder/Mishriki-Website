import { cpSync, existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const outputDirectory = resolve("out");
const sitesDirectory = resolve("dist");

if (!existsSync(outputDirectory)) {
  throw new Error("Next.js static export was not found at ./out.");
}

rmSync(sitesDirectory, { force: true, recursive: true });
cpSync(outputDirectory, sitesDirectory, { recursive: true });

console.log("Prepared the static Sites bundle in ./dist.");

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const hostingConfig = resolve(".openai", "hosting.json");
const sitesConfigDirectory = resolve("dist", ".openai");
const sitesHostingConfig = resolve(sitesConfigDirectory, "hosting.json");

if (!existsSync(hostingConfig)) {
  throw new Error("Sites configuration was not found at ./.openai/hosting.json.");
}

mkdirSync(sitesConfigDirectory, { recursive: true });
copyFileSync(hostingConfig, sitesHostingConfig);

console.log("Added the Sites configuration to ./dist.");

import { readFileSync, readdirSync, writeFileSync } from "fs";
import { join } from "path";

const registryDir = join(__dirname, "..", "registry");
const files = readdirSync(registryDir).filter(
  (f) => f.endsWith(".tsx") && f !== "registry.json"
);

const registry: Record<string, string> = {};

for (const file of files) {
  const name = file.replace(/\.tsx$/, "");
  const source = readFileSync(join(registryDir, file), "utf-8");
  registry[name] = source;
}

const outPath = join(registryDir, "registry.json");
writeFileSync(outPath, JSON.stringify(registry, null, 2));
console.log(
  `Built registry.json with ${Object.keys(registry).length} variants`
);

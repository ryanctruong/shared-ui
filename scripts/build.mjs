import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
await rm(dist, { recursive: true, force: true });

const result = spawnSync(process.execPath, [
  join(root, "node_modules/typescript/bin/tsc"), "-p", "tsconfig.build.json",
], { cwd: root, stdio: "inherit" });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);


async function copyStyles(directory, relative = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = join(directory, entry.name);
    const output = join(relative, entry.name);
    if (entry.isDirectory()) {
      await copyStyles(source, output);
    } else if (entry.isFile() && entry.name.endsWith(".css")) {
      const destination = join(dist, output);
      await mkdir(dirname(destination), { recursive: true });
      await cp(source, destination);
    }
  }
}
await copyStyles(join(root, "src"));

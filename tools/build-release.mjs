// Builds dist/module.zip and dist/module.json for a GitHub release.
// The art (_private/) is NOT in the git repository; it is added to the zip here, from the
// local _private folder, as the original module did. Usage: node tools/build-release.mjs 2.0.1
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) throw new Error("Give a version, e.g. node tools/build-release.mjs 2.0.1");
const root = path.resolve(import.meta.dirname, "..");
const repo = "devilish-cartography/Fantasy-RPG-UI";

// 1. Stamp the version and its download link into module.json.
const manifestPath = path.join(root, "module.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
manifest.version = version;
manifest.download = `https://github.com/${repo}/releases/download/v${version}/module.zip`;
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, "\t") + "\n");

// 2. Check the art and its licence are present.
for (const f of ["_private/LICENSE", "_private/gui/ui-board-stone.png"]) {
	if (!fs.existsSync(path.join(root, f))) throw new Error(`Missing ${f}: the art folder must be in place before building.`);
}

// 3. Zip the module files (Windows' own tar writes zip files with -a).
const dist = path.join(root, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);
const files = ["module.json", "README.md", "CHANGELOG.md", "LICENSE", "scripts", "styles", "_private"];
execFileSync("C:/Windows/System32/tar.exe", ["-a", "-c", "-f", path.join(dist, "module.zip"), ...files], { cwd: root });
fs.copyFileSync(manifestPath, path.join(dist, "module.json"));

// 4. Verify the zip.
const listing = execFileSync("C:/Windows/System32/tar.exe", ["-t", "-f", path.join(dist, "module.zip")], { encoding: "utf8" });
const pngs = listing.split(/\r?\n/).filter(l => l.endsWith(".png")).length;
for (const must of ["module.json", "scripts/init.mjs", "styles/module.css", "styles/assets.css", "_private/LICENSE"]) {
	if (!listing.split(/\r?\n/).includes(must)) throw new Error(`Zip is missing ${must}`);
}
console.log(`Built dist/module.zip (${(fs.statSync(path.join(dist, "module.zip")).size / 1024 / 1024).toFixed(1)} MB, ${pngs} images) for v${version}.`);

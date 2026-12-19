/**
 * Bundle the web component (+ embed-url) into embed/element.js for
 * <script type="module" src="/animals-widget/element.js"> hosts.
 */
import * as esbuild from "esbuild";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

await esbuild.build({
	absWorkingDir: root,
	entryPoints: ["element.ts"],
	bundle: true,
	format: "esm",
	outfile: join(root, "embed", "element.js"),
	platform: "browser",
});

console.log("Bundled element.ts → embed/element.js");

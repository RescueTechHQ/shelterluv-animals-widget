/**
 * Build static embed assets for a host app (e.g. Rescue Tech CMS).
 * Output: embed/ with base /animals-widget/ so asset URLs don't clash with the host SPA.
 * public/badges → embed/badges (Vite publicDir).
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	base: "/animals-widget/",
	build: {
		outDir: "embed",
		emptyOutDir: true,
		rollupOptions: {
			input: {
				animalsWidget: path.resolve(__dirname, "animals-widget.html"),
				animalDetail: path.resolve(__dirname, "animal-detail.html"),
			},
		},
	},
});

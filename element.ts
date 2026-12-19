import {
	DEFAULT_EMBED_HEIGHT,
	DEFAULT_EMBED_PATH,
	createAnimalsWidgetIframe,
} from "./embed-url.ts";

export const SHELTERLUV_ANIMALS_TAG = "shelterluv-animals" as const;

/**
 * Framework-agnostic embed:
 *
 *   <script type="module" src="/animals-widget/element.js"></script>
 *   <shelterluv-animals gid="24538" animal-type="Dog"></shelterluv-animals>
 *
 * Attributes: gid, animal-type (Dog|Cat), base, embed-height, title, custom-detail (true|false)
 */
export class ShelterluvAnimalsElement extends HTMLElement {
	static get observedAttributes(): string[] {
		return ["gid", "animal-type", "base", "embed-height", "title", "custom-detail"];
	}

	connectedCallback(): void {
		this.#render();
	}

	attributeChangedCallback(): void {
		if (this.isConnected) this.#render();
	}

	#render(): void {
		const gid = (this.getAttribute("gid") || "").trim();
		if (!gid) {
			this.replaceChildren();
			return;
		}

		const animalType = this.getAttribute("animal-type") === "Cat" ? "Cat" : "Dog";
		const base = this.getAttribute("base") || DEFAULT_EMBED_PATH;
		const heightAttr = this.getAttribute("embed-height");
		const embedHeight = heightAttr ? Number.parseInt(heightAttr, 10) : DEFAULT_EMBED_HEIGHT;
		const customDetailAttr = this.getAttribute("custom-detail");
		const customDetail = customDetailAttr == null ? true : customDetailAttr !== "false";
		const title = this.getAttribute("title") || undefined;

		const iframe = createAnimalsWidgetIframe({
			base,
			gid,
			animalType,
			embedHeight: Number.isFinite(embedHeight) ? embedHeight : DEFAULT_EMBED_HEIGHT,
			customDetail,
			title,
		});
		if (!iframe) {
			this.replaceChildren();
			return;
		}

		this.style.setProperty(
			"--shelterluv-embed-height",
			`${Number.isFinite(embedHeight) ? embedHeight : DEFAULT_EMBED_HEIGHT}px`,
		);
		this.replaceChildren(iframe);
	}
}

/** Idempotent `customElements.define` for `<shelterluv-animals>`. */
export function defineShelterluvAnimalsElement(): void {
	if (typeof customElements === "undefined") return;
	if (customElements.get(SHELTERLUV_ANIMALS_TAG)) return;
	customElements.define(SHELTERLUV_ANIMALS_TAG, ShelterluvAnimalsElement);
}

defineShelterluvAnimalsElement();

declare global {
	interface HTMLElementTagNameMap {
		"shelterluv-animals": ShelterluvAnimalsElement;
	}
}

export {};

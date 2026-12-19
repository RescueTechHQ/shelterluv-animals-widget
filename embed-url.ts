/** Default iframe height (px) used by the animals widget embed. */
export const DEFAULT_EMBED_HEIGHT = 1048;

/** Same-origin path when the host syncs package `embed/` assets under /animals-widget/. */
export const DEFAULT_EMBED_PATH = "/animals-widget/animals-widget.html";

export type AnimalsWidgetEmbedOpts = {
	base?: string;
	gid: string;
	animalType: "Dog" | "Cat";
	embedHeight?: number;
	customDetail?: boolean;
	title?: string;
};

export type AnimalsWidgetIframeProps = {
	src: string;
	title: string;
	width: string;
	height: number;
	loading: "lazy";
	referrerPolicy: "no-referrer-when-downgrade";
	style: { border: 0 };
};

/** Build the animals widget iframe src. */
export function buildAnimalsWidgetUrl({
	base = DEFAULT_EMBED_PATH,
	gid,
	animalType,
	embedHeight = DEFAULT_EMBED_HEIGHT,
	customDetail = true,
}: AnimalsWidgetEmbedOpts): string {
	const url = new URL(base, "https://example.invalid");
	url.searchParams.set("GID", gid);
	url.searchParams.set("animalType", animalType);
	if (customDetail) url.searchParams.set("customDetail", "true");
	if (embedHeight != null) url.searchParams.set("embedHeight", String(embedHeight));

	// Absolute http(s) base → full URL; relative path base → path + query only.
	if (/^https?:\/\//i.test(base)) {
		return url.toString();
	}
	return `${url.pathname}${url.search}`;
}

/** Attribute bag for an animals widget iframe (framework-agnostic / React-friendly). */
export function buildAnimalsWidgetIframeProps({
	base = DEFAULT_EMBED_PATH,
	gid,
	animalType,
	embedHeight = DEFAULT_EMBED_HEIGHT,
	customDetail = true,
	title,
}: AnimalsWidgetEmbedOpts): AnimalsWidgetIframeProps {
	const height = embedHeight ?? DEFAULT_EMBED_HEIGHT;
	return {
		src: buildAnimalsWidgetUrl({ base, gid, animalType, embedHeight: height, customDetail }),
		title: title || `Adoptable ${animalType}s`,
		width: "100%",
		height,
		loading: "lazy",
		referrerPolicy: "no-referrer-when-downgrade",
		style: { border: 0 },
	};
}

/** HTML string for drop-in embeds on other sites. */
export function buildAnimalsWidgetIframeHtml(opts: AnimalsWidgetEmbedOpts): string {
	const props = buildAnimalsWidgetIframeProps(opts);
	const height = String(props.height);
	const style = "border:0;width:100%;";
	return `<iframe src="${escapeAttr(props.src)}" title="${escapeAttr(props.title)}" width="100%" height="${escapeAttr(height)}" style="${style}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
}

/**
 * Create an iframe element (browser / Workers with DOM).
 * Returns null when `document` is unavailable.
 */
export function createAnimalsWidgetIframe(opts: AnimalsWidgetEmbedOpts): HTMLIFrameElement | null {
	if (typeof document === "undefined") return null;
	const props = buildAnimalsWidgetIframeProps(opts);
	const iframe = document.createElement("iframe");
	iframe.src = props.src;
	iframe.title = props.title;
	iframe.width = "100%";
	iframe.height = String(props.height);
	iframe.loading = "lazy";
	iframe.referrerPolicy = "no-referrer-when-downgrade";
	iframe.style.border = "0";
	iframe.style.width = "100%";
	return iframe;
}

function escapeAttr(value: string): string {
	return String(value)
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");
}

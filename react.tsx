import { createElement, type ReactElement } from "react";
import {
	DEFAULT_EMBED_HEIGHT,
	buildAnimalsWidgetIframeProps,
	type AnimalsWidgetEmbedOpts,
} from "./embed-url.ts";

export type AnimalsWidgetProps = AnimalsWidgetEmbedOpts & {
	gid: string;
	animalType: "Dog" | "Cat";
	className?: string;
};

/** React iframe embed for the Shelterluv animals widget. */
export function AnimalsWidget({
	gid,
	animalType,
	base,
	embedHeight = DEFAULT_EMBED_HEIGHT,
	customDetail,
	title,
	className,
}: AnimalsWidgetProps): ReactElement {
	const iframeProps = buildAnimalsWidgetIframeProps({
		base,
		gid,
		animalType,
		embedHeight,
		customDetail,
		title,
	});

	return createElement(
		"div",
		{
			className: className || undefined,
			style: { ["--shelterluv-embed-height" as string]: `${embedHeight}px` },
		},
		createElement("iframe", iframeProps),
	);
}

export {
	DEFAULT_EMBED_HEIGHT,
	DEFAULT_EMBED_PATH,
	buildAnimalsWidgetUrl,
	buildAnimalsWidgetIframeProps,
	buildAnimalsWidgetIframeHtml,
	createAnimalsWidgetIframe,
} from "./embed-url.ts";

export type { AnimalsWidgetEmbedOpts, AnimalsWidgetIframeProps } from "./embed-url.ts";

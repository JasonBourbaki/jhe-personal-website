import { h as _h, type Properties } from "hastscript";
import type { Paragraph } from "mdast";

// Fields read when mdast is converted to HTML; mdast's own types don't include them
declare module "mdast" {
	interface ParagraphData {
		hName?: string | undefined;
		hProperties?: Properties | undefined;
	}
}

/** From Astro Starlight: Function that generates an mdast HTML tree ready for conversion to HTML by rehype. */
// biome-ignore lint/suspicious/noExplicitAny: allow any children
export function h(el: string, attrs: Properties = {}, children: any[] = []): Paragraph {
	const { properties, tagName } = _h(el, attrs);
	return {
		children,
		data: { hName: tagName, hProperties: properties },
		type: "paragraph",
	};
}

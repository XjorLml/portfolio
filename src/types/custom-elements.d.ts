import type { DetailedHTMLProps, HTMLAttributes } from "react";

type CustomElement<Extra = object> = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & Extra;

/**
 * The custom elements the pages use: the site's own reactions
 * (src/reactions/elements.ts) and the two Sakuga VFX components
 * (public/sakuga-vfx/).
 */
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "rx-link": CustomElement<{ variant?: "primary" }>;
      "rx-path": CustomElement<{ word?: string }>;
      "rx-copy": CustomElement;
      "sakuga-button": CustomElement<{ variant?: "secondary" }>;
      "sakuga-tabs": CustomElement<{ label?: string }>;
    }
  }
}

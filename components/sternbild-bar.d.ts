import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sternbild-bar": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { sticky?: string };
      "sternbild-copyright": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

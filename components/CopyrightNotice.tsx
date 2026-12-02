import Script from "next/script";
import { page } from "@/lib/site";

/** Renders the shared copyright notice from public/shared/sternbild-footer.js so the notice lives in one file only. */
export function CopyrightNotice() {
  return (
    <>
      <Script src={page("/shared/sternbild-footer.js")} strategy="afterInteractive" />
      <sternbild-copyright />
    </>
  );
}

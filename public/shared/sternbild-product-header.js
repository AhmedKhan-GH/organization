/*
 * <sternbild-product-header>: the header of a Sternbild product site, in the format of the Caliper landing page. The
 * organization site serves this one file, so a change here updates every product site.
 *
 *   <script src="https://ahmedkhan-gh.github.io/organization/shared/sternbild-product-header.js"></script>
 *   <sternbild-product-header name="Compass" font="caliper" home="./"
 *       icon="https://ahmedkhan-gh.github.io/organization/assets/caliper-icon-minerals-web.svg">
 *     <a href="examples/">Examples</a>
 *     <a href="docs/">Docs</a>
 *     <a href="https://github.com/example/repo" data-icon="github" aria-label="Source">Source</a>
 *     <a href="#download" data-style="outline">Download</a>
 *     <span data-style="filled" role="link" aria-disabled="true" title="Opens soon">Contact Sales</span>
 *   </sternbild-product-header>
 *
 * Attributes:
 *   name   The product name. The header shows it in capitals.
 *   icon   The URL of the product icon. It is 32 px square and lines up under the Sternbild lockup.
 *   font   An application wordmark face ("caliper" or "astrolabe") shows the name in that product's own display face
 *          with no letter spacing. Any other value, or none, shows the name in Sternbild Display with the house letter
 *          spacing.
 *   home   The URL that the icon and the name open.
 *
 * Children, in the light DOM, keep their own events and the page's own scripts:
 *   plain links      The navigation. A link with data-icon="github" shows the GitHub icon before its text, and at 400 px
 *                    and narrower it shows the icon alone, so give it an aria-label.
 *   data-style       "outline" or "filled" makes a button of the same size. A disabled button has aria-disabled="true".
 *                    On a phone, the outline buttons move into the navigation row when the header has navigation links.
 *   slot="controls"  Controls that sit between the navigation and the buttons, such as the Caliper demo player. The page
 *                    styles them and decides where they go on a phone.
 *   slot="line"      A line on the header's bottom edge, such as the demo progress line. The page styles it. The header
 *                    is its positioned container, so "position: absolute; bottom: -1px" places it on the edge.
 *
 * The header is full width and sticky, 60 px tall. At 1000 px and narrower the spacing is tighter. At 760 px and
 * narrower it has two rows, the brand and the filled buttons above the navigation row. The host element is the
 * sticky box, so a page can use it as the header element, for example with class="cal-head".
 */
(function () {
  var ORG = "https://ahmedkhan-gh.github.io/organization";
  var PLEX = "Sternbild Header Plex";
  var DISPLAY = "Sternbild Header Display";
  var PRODUCT_FONTS = {
    caliper: { family: "Sternbild Header Caliper", file: "CaliperDisplay-Regular.woff2" },
    astrolabe: { family: "Sternbild Header Astrolabe", file: "AstrolabeDisplay-Regular.woff2" }
  };
  var C = {
    ground: "#181715", deep: "#12110f", rule: "#2c2b28", parchment: "#e8e0d0", secondary: "#c1baaa",
    bronze: "#b38b59", hover: "#c49b68",
  };
  var GITHUB =
    "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z";

  // Font faces do not work from inside a shadow root, so the faces go into the document, once. A face downloads only
  // when a page uses it.
  function ensureFonts() {
    if (document.getElementById("sternbild-product-header-fonts")) return;
    var face = document.createElement("style");
    face.id = "sternbild-product-header-fonts";
    var faces = [
      [PLEX, "IBMPlexSansCondensed-Regular.ttf", "truetype"],
      [DISPLAY, "SternbildDisplay-Regular.woff2", "woff2"],
    ];
    Object.keys(PRODUCT_FONTS).forEach(function (key) {
      faces.push([PRODUCT_FONTS[key].family, PRODUCT_FONTS[key].file, "woff2"]);
    });
    face.textContent = faces.map(function (f) {
      return '@font-face { font-family: "' + f[0] + '"; src: url("' + ORG + "/assets/fonts/" + f[1] + '") format("' +
        f[2] + '"); font-display: swap; }';
    }).join("\n");
    document.head.appendChild(face);
  }
  ensureFonts();

  var TEXT = '"' + PLEX + '", -apple-system, "Helvetica Neue", sans-serif';

  var CSS = [
    ":host { display: block; position: sticky; top: 0; z-index: 10; color: " + C.parchment + ";",
    "  -webkit-font-smoothing: antialiased; }",
    "* { box-sizing: border-box; }",
    "a { color: inherit; text-decoration: none; }",
    "header { position: relative; background: " + C.ground + "; border-bottom: 1px solid " + C.rule + "; }",
    ".wrap { height: 60px; padding: 0 32px; display: flex; align-items: center; gap: 56px; }",
    ".brand { display: inline-flex; align-items: center; gap: 10px; }",
    ".brand:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: 3px; }",
    ".brand img { display: block; width: 32px; height: 32px; flex: none; }",
    ".lockup { position: relative; display: inline-block; padding-top: 2px; }",
    '.name { font: 20px/1 var(--sb-header-font, "' + DISPLAY + '"), "' + PLEX + '", sans-serif;',
    '  letter-spacing: var(--sb-header-tracking, .22em); font-kerning: normal; font-feature-settings: "kern" 1;',
    "  font-synthesis: none; text-transform: uppercase; color: " + C.parchment + "; }",
    ".nav { display: flex; gap: 36px; font: 17px/1 " + TEXT + "; color: " + C.secondary + "; }",
    ".no-nav .nav { display: none; }",
    ".actions { margin-left: auto; display: flex; align-items: center; gap: 10px; }",
    ".has-controls .actions { margin-left: 0; }",
    "::slotted(a) { color: inherit; text-decoration: none; transition: color .15s; }",
    "::slotted(a:hover), ::slotted(a:focus-visible) { color: " + C.parchment + " !important; }",
    "::slotted(a:focus-visible) { outline: 1px solid " + C.bronze + "; outline-offset: 3px; }",
    "::slotted([data-icon]) { display: inline-flex; align-items: center; gap: 9px; }",
    "::slotted([data-style]) { display: inline-flex; align-items: center; height: 30px; padding: 0 14px;",
    "  font: 12px/1 " + TEXT + "; letter-spacing: .16em; text-transform: uppercase; white-space: nowrap; }",
    '::slotted([data-style="filled"]) { background: ' + C.bronze + "; color: " + C.deep + " !important; }",
    '::slotted([data-style="filled"]:hover) { background: ' + C.hover + "; }",
    '::slotted([data-style="outline"]) { border: 1px solid ' + C.bronze + "; color: " + C.parchment + " !important; }",
    '::slotted([data-style][aria-disabled="true"]) { opacity: .5; cursor: not-allowed; user-select: none; }',
    '::slotted([data-style="filled"][aria-disabled="true"]:hover) { background: ' + C.bronze + "; }",
    "@media (min-width: 761px) and (max-width: 1000px) {",
    "  .wrap { gap: 36px; }",
    "  .nav { gap: 28px; }",
    "}",
    "@media (max-width: 760px) {",
    "  .wrap { height: auto; flex-wrap: wrap; gap: 0; padding: 10px 16px 0; }",
    "  .wrap .actions { margin-left: auto; }",
    "  .nav { order: 3; flex-basis: 100%; margin-top: 10px; height: 40px; align-items: center; gap: 28px;",
    "    border-top: 1px solid " + C.rule + "; font-size: 16px; }",
    "  ::slotted([data-style]) { padding: 0 12px; }",
    "  .nav ::slotted([data-style]) { margin-left: auto; }",
    "}",
    "@media (max-width: 400px) {",
    "  .nav { gap: 16px; }",
    "  ::slotted([data-icon]) { gap: 0; font-size: 0; }",
    "}",
  ].join("\n");

  function el(tag, props) {
    var e = document.createElement(tag);
    for (var k in props) e.setAttribute(k, props[k]);
    return e;
  }

  class SternbildProductHeader extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var root = this.attachShadow({ mode: "open" });
      var style = el("style");
      style.textContent = CSS;

      ensureFonts();
      var header = el("header");
      var wrap = el("div", { class: "wrap" });
      var fontKey = (this.getAttribute("font") || "").toLowerCase();
      if (Object.prototype.hasOwnProperty.call(PRODUCT_FONTS, fontKey)) {
        wrap.style.setProperty("--sb-header-font", '"' + PRODUCT_FONTS[fontKey].family + '", "' + DISPLAY + '"');
        wrap.style.setProperty("--sb-header-tracking", "0");
      }
      var brand = el("a", { class: "brand", href: this.getAttribute("home") || "./" });
      brand.appendChild(el("img", { src: this.getAttribute("icon") || "", width: "32", height: "32", alt: "" }));
      var lockup = el("span", { class: "lockup" });
      var name = el("span", { class: "name" });
      name.textContent = this.getAttribute("name") || "";
      lockup.appendChild(name);
      brand.appendChild(lockup);

      var nav = el("nav", { class: "nav", "aria-label": this.getAttribute("name") || "Product" });
      nav.appendChild(el("slot", { name: "nav" }));
      var actions = el("div", { class: "actions" });
      actions.appendChild(el("slot", { name: "actions" }));
      var controls = el("slot", { name: "controls" });
      var line = el("slot", { name: "line" });
      var pending = el("slot");
      pending.style.display = "none";

      wrap.append(brand, nav, controls, actions);
      header.append(wrap, line);
      root.append(style, header, pending);

      this.wrap = wrap;
      this.narrow = window.matchMedia("(max-width: 760px)");
      var self = this;
      pending.addEventListener("slotchange", function () { self.place(); });
      controls.addEventListener("slotchange", function () {
        wrap.classList.toggle("has-controls", controls.assignedElements().length > 0);
      });
      this.narrow.addEventListener("change", function () { self.place(); });
      new MutationObserver(function () { self.place(); }).observe(this, { childList: true });
      this.place();
    }

    // Sends each child to its place. Navigation links go to the nav row and buttons to the buttons. On a phone the
    // outline buttons join the nav row, if the header has links there.
    place() {
      var kids = Array.prototype.slice.call(this.children);
      var hasLinks = kids.some(function (k) {
        return !k.hasAttribute("data-style") && ["controls", "line"].indexOf(k.getAttribute("slot")) < 0;
      });
      var inNav = 0;
      var narrow = this.narrow.matches;
      kids.forEach(function (k) {
        var slot = k.getAttribute("slot");
        if (slot === "controls" || slot === "line") return;
        var style = k.getAttribute("data-style");
        var target = !style || (narrow && hasLinks && style === "outline") ? "nav" : "actions";
        if (slot !== target) k.setAttribute("slot", target);
        if (target === "nav") inNav++;
        if (k.getAttribute("data-icon") === "github" && !k.querySelector("svg")) {
          var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          svg.setAttribute("viewBox", "0 0 16 16");
          svg.setAttribute("width", "18");
          svg.setAttribute("height", "18");
          svg.setAttribute("aria-hidden", "true");
          svg.style.flex = "none";
          var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("fill", "currentColor");
          path.setAttribute("d", GITHUB);
          svg.appendChild(path);
          k.insertBefore(svg, k.firstChild);
        }
      });
      this.wrap.classList.toggle("no-nav", inNav === 0);
    }
  }

  if (!customElements.get("sternbild-product-header")) {
    customElements.define("sternbild-product-header", SternbildProductHeader);
  }
})();

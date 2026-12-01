/*
 * <sternbild-product-header>: the header of a Sternbild product site, in the format of the Caliper landing page. The
 * organization site serves this one file, so a change here updates every product site.
 *
 *   <script src="https://ahmedkhan-gh.github.io/organization/shared/sternbild-product-header.js"></script>
 *   <sternbild-product-header name="Caliper" font="caliper" home="./"
 *       icon="https://ahmedkhan-gh.github.io/organization/assets/caliper-icon-minerals-web.svg">
 *     <nav-group label="Interfaces" columns="2">
 *       <a href="interfaces/#app" data-summary="Desktop app for live runs">Caliper App</a>
 *       <a href="interfaces/#cpp" data-summary="C++ and C views and streams" data-status="In progress">Caliper C++</a>
 *       <a href="interfaces/" data-all>All interfaces →</a>
 *     </nav-group>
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
 *   font   An application wordmark face ("atlas", "alidade", "astrolabe", "compass", or "caliper") shows the name in
 *          that product's own display face with no letter spacing. Any other value, or none, shows the name in
 *          Sternbild Display with the house letter spacing.
 *   home   The URL that the icon and the name open.
 *
 * Children, in the light DOM, keep their own events and the page's own scripts:
 *   <nav-group>      A mega menu group with label, optional columns ("1" or "2"), and optional aria-current="page".
 *                    Child <a> links hold item names, optional data-summary descriptions, optional data-status tags,
 *                    and an optional data-all footer link. Without JavaScript, the child links remain plain links.
 *   plain links      The navigation, shown in light-DOM order alongside <nav-group> triggers. A link with
 *                    data-icon="github" shows the GitHub icon before its text.
 *   data-style       "outline" or "filled" makes a button of the same size. A disabled button has aria-disabled="true".
 *   slot="controls"  Controls that sit between the navigation and the buttons, such as the Caliper demo player. The page
 *                    styles them and decides where they go on a phone.
 *   slot="line"      A line on the header's bottom edge, such as the demo progress line. The page styles it. The header
 *                    is its positioned container, so "position: absolute; bottom: -1px" places it on the edge.
 *
 * The header is full width and sticky, 60 px tall. Between 901 px and 1120 px the desktop spacing tightens. At 900 px
 * and narrower, sites with navigation collapse into a single 60 px row with a menu button that opens a full-screen
 * menu; sites without navigation keep the brand and action buttons in one row. Menus open only on click or keyboard.
 */
(function () {
  var ORG = "https://ahmedkhan-gh.github.io/organization";
  var PLEX = "Sternbild Header Plex";
  var DISPLAY = "Sternbild Header Display";
  var PRODUCT_FONTS = {
    atlas: { family: "Sternbild Header Atlas", file: "AtlasDisplay-Regular.woff2" },
    alidade: { family: "Sternbild Header Alidade", file: "AlidadeDisplay-Regular.woff2" },
    astrolabe: { family: "Sternbild Header Astrolabe", file: "AstrolabeDisplay-Regular.woff2" },
    compass: { family: "Sternbild Header Compass", file: "CompassDisplay-Regular.woff2" },
    caliper: { family: "Sternbild Header Caliper", file: "CaliperDisplay-Regular.woff2" }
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

  var M = { border: "#4b4945", hoverBg: "#201f1c", muted: "#a8a192" };
  var INSTANCE_ID = 0;

  var CSS = [
    ":host { display: block; position: sticky; top: 0; z-index: 10; color: " + C.parchment + ";",
    "  -webkit-font-smoothing: antialiased; }",
    "* { box-sizing: border-box; }",
    "a { color: inherit; text-decoration: none; }",
    "header { position: relative; background: " + C.ground + "; border-bottom: 1px solid " + C.rule + "; }",
    ".wrap { height: 60px; padding: 0 32px; display: flex; align-items: center; gap: 44px; }",
    ".brand { display: inline-flex; align-items: center; gap: 10px; }",
    ".brand:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: 3px; }",
    ".brand img { display: block; width: 32px; height: 32px; flex: none; }",
    ".lockup { position: relative; display: inline-block; padding-top: 2px; }",
    '.name { font: 20px/1 var(--sb-header-font, "' + DISPLAY + '"), "' + PLEX + '", sans-serif;',
    '  letter-spacing: var(--sb-header-tracking, .22em); font-kerning: normal; font-variant-ligatures: common-ligatures;',
    '  font-feature-settings: "liga" 1, "kern" 1; font-synthesis: none; text-transform: uppercase;',
    "  color: " + C.parchment + "; }",
    ".brand { flex: none; }",
    ".brand:focus-visible { border-radius: 0; }",
    ".nav { display: flex; align-items: center; gap: 28px; font: 17px/1 " + TEXT + "; color: " + C.secondary + ";",
    "  flex: none; white-space: nowrap; }",
    ".no-nav .nav { display: none; }",
    ".actions { margin-left: auto; display: flex; align-items: center; gap: 10px; flex: none; }",
    ".has-controls .actions { margin-left: 0; }",
    "::slotted(a) { color: inherit; text-decoration: none; transition: color .15s; }",
    "::slotted(a:hover), ::slotted(a:focus-visible) { color: " + C.parchment + " !important; }",
    "::slotted(a:focus-visible), ::slotted([data-style]:focus-visible) { outline: 1px solid " + C.bronze + " !important;",
    "  outline-offset: 3px !important; border-radius: 0 !important; }",
    '.nav ::slotted(a[aria-current="page"]) { color: ' + C.parchment + " !important;",
    "  border-bottom: 1px solid " + C.bronze + "; padding-bottom: 3px; margin-bottom: -4px; }",
    "::slotted([data-icon]) { display: inline-flex; align-items: center; gap: 9px; }",
    "::slotted([data-style]) { display: inline-flex; align-items: center; height: 30px; padding: 0 14px;",
    "  font: 12px/1 " + TEXT + "; letter-spacing: .16em; text-transform: uppercase; white-space: nowrap;",
    "  border-radius: 0 !important; }",
    '::slotted([data-style="filled"]) { background: ' + C.bronze + "; color: " + C.deep + " !important; }",
    '::slotted([data-style="filled"]:hover), ::slotted([data-style="filled"]:focus-visible) { background: ' + C.hover + ";",
    "  color: " + C.deep + " !important; }",
    '::slotted([data-style="outline"]) { border: 1px solid ' + C.bronze + "; color: " + C.parchment + " !important; }",
    '::slotted([data-style="outline"]:not([aria-disabled="true"]):hover) { border-color: ' + C.hover + ";",
    "  background: " + M.hoverBg + "; }",
    '::slotted([data-style][aria-disabled="true"]) { opacity: .5; cursor: not-allowed; user-select: none; }',
    '::slotted([data-style="filled"][aria-disabled="true"]:hover) { background: ' + C.bronze + "; }",

    // Desktop mega menu triggers and panels.
    ".group { display: inline-flex; align-items: center; }",
    ".group-btn { display: inline-flex; align-items: center; gap: 5px; padding: 0; margin: 0; border: 0; border-radius: 0;",
    "  background: transparent; font: inherit; color: inherit; cursor: pointer; white-space: nowrap;",
    "  transition: color .15s; }",
    '.group-btn:hover, .group-btn:focus-visible, .group-btn[aria-expanded="true"] { color: ' + C.parchment + "; }",
    ".group-btn:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: 3px; border-radius: 0; }",
    '.group-btn[aria-current="page"] { color: ' + C.parchment + "; border-bottom: 1px solid " + C.bronze + ";",
    "  padding-bottom: 3px; margin-bottom: -4px; }",
    ".caret { display: inline-block; font-size: 12px; line-height: 1; transition: color .15s; }",
    '.group-btn[aria-expanded="true"] .caret { color: ' + C.bronze + "; transform: rotate(180deg); }",
    ".panel { position: absolute; top: 100%; left: 0; z-index: 30; width: min(440px, calc(100% - 48px));",
    "  max-height: calc(100vh - 76px); overflow-y: auto; background: " + C.ground + ";",
    "  border: 1px solid " + M.border + "; border-radius: 0; box-shadow: none; white-space: normal; }",
    ".panel[hidden] { display: none; }",
    ".panel.cols-2 { width: min(720px, calc(100% - 48px)); }",
    ".panel-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1px; background: " + C.rule + "; }",
    ".panel.cols-2 .panel-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }",
    ".item { display: block; padding: 10px 16px; background: " + C.ground + "; border-radius: 0;",
    "  transition: background .15s; }",
    '.item:hover, .item:focus-visible, .item[aria-current="page"] { background: ' + M.hoverBg + "; }",
    ".item:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: -2px; border-radius: 0; }",
    ".item-empty { background: " + C.ground + "; }",
    ".item-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }",
    ".item-name { font: 13px/1.25 " + TEXT + "; letter-spacing: .16em; text-transform: uppercase;",
    "  color: " + C.parchment + "; }",
    ".item-status { font: 10.5px/1 " + TEXT + "; letter-spacing: .16em; text-transform: uppercase;",
    "  color: " + C.bronze + "; white-space: nowrap; flex: none; }",
    ".item-desc { display: block; margin-top: 3px; font: 14px/1.35 " + TEXT + "; color: " + M.muted + ";",
    "  transition: color .15s; }",
    ".item:hover .item-desc, .item:focus-visible .item-desc { color: " + C.secondary + "; }",
    ".panel-all { display: block; padding: 12px 16px; background: " + C.ground + ";",
    "  border-top: 1px solid " + C.rule + "; border-radius: 0; font: 12px/1 " + TEXT + ";",
    "  letter-spacing: .18em; text-transform: uppercase; color: " + C.bronze + ";",
    "  transition: color .15s, background .15s; }",
    ".panel-all:hover, .panel-all:focus-visible { color: " + C.hover + "; background: " + M.hoverBg + "; }",
    ".panel-all:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: -2px; border-radius: 0; }",

    // Phone menu button and full-screen phone menu.
    ".menu-btn { display: none; flex-direction: column; align-items: center; justify-content: center; gap: 5px;",
    "  width: 36px; height: 36px; padding: 0; margin: 0; flex: none; background: transparent;",
    "  border: 1px solid " + M.border + "; border-radius: 0; box-shadow: none; color: " + C.parchment + ";",
    "  cursor: pointer; transition: border-color .15s, color .15s; }",
    ".menu-btn:hover { border-color: " + C.bronze + "; }",
    ".menu-btn:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: 3px; border-radius: 0; }",
    ".menu-btn .bar { display: block; width: 16px; height: 1px; background: currentColor; }",
    '.menu-btn[aria-expanded="true"] { border-color: ' + C.bronze + "; color: " + C.bronze + "; }",
    '.menu-btn[aria-expanded="true"] .bar:nth-child(1) { transform: translateY(6px) rotate(45deg); }',
    '.menu-btn[aria-expanded="true"] .bar:nth-child(2) { opacity: 0; }',
    '.menu-btn[aria-expanded="true"] .bar:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }',
    ".mobile-menu { display: none; position: fixed; left: 0; right: 0; top: 61px; margin-top: -1px; bottom: 0;",
    "  z-index: 40; background: " + C.ground + "; border-top: 1px solid " + M.border + "; border-radius: 0;",
    "  box-shadow: none; overflow-y: auto; -webkit-overflow-scrolling: touch; }",
    ".mobile-menu[hidden] { display: none; }",
    ".mobile-nav { display: flex; flex-direction: column; }",
    ".mgroup { border-bottom: 1px solid " + C.rule + "; }",
    ".mgroup-btn { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 16px;",
    "  margin: 0; border: 0; border-radius: 0; background: transparent; font: 18px/1 " + TEXT + ";",
    "  color: " + C.parchment + "; text-align: left; cursor: pointer; transition: background .15s, color .15s; }",
    ".mgroup-btn:hover { background: " + M.hoverBg + "; }",
    ".mgroup-btn:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: -2px; border-radius: 0; }",
    '.mgroup-btn[aria-current="page"] { border-left: 2px solid ' + C.bronze + "; padding-left: 14px; }",
    ".mgroup-btn .caret { color: " + C.secondary + "; }",
    '.mgroup-btn[aria-expanded="true"] .caret { color: ' + C.bronze + "; transform: rotate(180deg); }",
    ".mgroup-panel[hidden] { display: none; }",
    ".mitem { display: block; padding: 12px 16px 12px 24px; border-top: 1px solid " + C.rule + ";",
    "  background: " + C.ground + "; border-radius: 0; transition: background .15s; }",
    '.mitem:hover, .mitem:focus-visible, .mitem[aria-current="page"] { background: ' + M.hoverBg + "; }",
    ".mitem:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: -2px; border-radius: 0; }",
    ".mitem:hover .item-desc, .mitem:focus-visible .item-desc { color: " + C.secondary + "; }",
    ".mgroup-all { display: block; padding: 13px 16px 13px 24px; border-top: 1px solid " + C.rule + ";",
    "  background: " + C.ground + "; border-radius: 0; font: 12px/1 " + TEXT + "; letter-spacing: .18em;",
    "  text-transform: uppercase; color: " + C.bronze + "; transition: color .15s, background .15s; }",
    ".mgroup-all:hover, .mgroup-all:focus-visible { color: " + C.hover + "; background: " + M.hoverBg + "; }",
    ".mgroup-all:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: -2px; border-radius: 0; }",
    ".mobile-nav ::slotted(a) { display: flex; align-items: center; gap: 10px; width: 100%; padding: 15px 16px;",
    "  border-bottom: 1px solid " + C.rule + "; font: 18px/1 " + TEXT + "; color: " + C.secondary + ";",
    "  transition: color .15s, background .15s; }",
    ".mobile-nav ::slotted(a:hover), .mobile-nav ::slotted(a:focus-visible) { color: " + C.parchment + " !important;",
    "  background: " + M.hoverBg + "; }",
    ".mobile-nav ::slotted(a:focus-visible) { outline: 1px solid " + C.bronze + " !important;",
    "  outline-offset: -2px !important; border-radius: 0 !important; }",
    '.mobile-nav ::slotted(a[aria-current="page"]) { color: ' + C.parchment + " !important;",
    "  border-left: 2px solid " + C.bronze + "; padding-left: 14px; }",
    ".mobile-actions { padding: 20px 16px; display: flex; flex-wrap: wrap; gap: 10px; }",
    ".mobile-actions[hidden] { display: none; }",
    ".mobile-actions ::slotted([data-style]) { height: 34px; padding: 0 14px; }",

    "@media (min-width: 901px) and (max-width: 1120px) {",
    "  .wrap { padding: 0 20px; gap: 20px; }",
    "  .nav { gap: 16px; font-size: 16px; }",
    "  ::slotted([data-style]) { padding: 0 10px; }",
    "}",
    "@media (max-width: 900px) {",
    "  .wrap { height: 60px; padding: 0 16px; gap: 12px; }",
    "  .brand { margin-right: auto; }",
    "  .nav { display: none; }",
    "  .actions { margin-left: 0; }",
    "  .wrap:not(.no-nav) .actions { display: none; }",
    "  .wrap:not(.no-nav) .menu-btn { display: inline-flex; }",
    "  .mobile-menu:not([hidden]) { display: block; }",
    "  ::slotted([data-style]) { padding: 0 12px; }",
    "}",
  ].join("\n");

  var COPY_ATTRS = ["href", "target", "rel", "title", "aria-current", "aria-label", "download"];
  var OBS_ATTRS = [
    "label", "columns", "aria-current", "href", "target", "rel", "title", "aria-label",
    "download", "data-summary", "data-status", "data-all", "data-style", "data-icon", "slot",
  ];

  function el(tag, props, text) {
    var e = document.createElement(tag);
    for (var k in props) e.setAttribute(k, props[k]);
    if (text) e.textContent = text;
    return e;
  }

  function isNavGroup(node) {
    return node && node.nodeType === 1 && node.tagName.toLowerCase() === "nav-group";
  }

  function isReservedSlot(node) {
    var s = node.getAttribute("slot");
    return s === "controls" || s === "line";
  }

  function copyLinkAttrs(src, dst) {
    COPY_ATTRS.forEach(function (name) {
      if (src.hasAttribute(name)) dst.setAttribute(name, src.getAttribute(name));
    });
  }

  function buildItemLink(src, cls) {
    var a = el("a", { class: cls });
    copyLinkAttrs(src, a);
    var head = el("span", { class: "item-head" });
    head.appendChild(el("span", { class: "item-name" }, (src.textContent || "").trim()));
    var status = (src.getAttribute("data-status") || "").trim();
    if (status) head.appendChild(el("span", { class: "item-status" }, status));
    a.appendChild(head);
    var summary = (src.getAttribute("data-summary") || "").trim();
    if (summary) a.appendChild(el("span", { class: "item-desc" }, summary));
    return a;
  }

  function buildAllLink(src, cls) {
    var a = el("a", { class: cls }, (src.textContent || "").trim());
    copyLinkAttrs(src, a);
    return a;
  }

  function ensureGithubIcon(link) {
    if (link.getAttribute("data-icon") !== "github" || link.querySelector("svg")) return;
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
    link.insertBefore(svg, link.firstChild);
  }

  class SternbildProductHeader extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) {
        this._bind();
        this.place();
        return;
      }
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

      var hostStateStyle = el("style");
      this._uid = "sb-ph-" + (++INSTANCE_ID);
      var navLabel = this.getAttribute("name") || "Product";
      var nav = el("nav", { class: "nav", "aria-label": navLabel });
      var actions = el("div", { class: "actions" });
      actions.appendChild(el("slot", { name: "actions" }));
      var controls = el("slot", { name: "controls" });
      var line = el("slot", { name: "line" });
      var pending = el("slot");
      pending.style.display = "none";

      var mobileId = this._uid + "-mobile";
      var menuBtn = el("button", {
        type: "button",
        class: "menu-btn",
        "aria-expanded": "false",
        "aria-controls": mobileId,
        "aria-label": "Menu",
      });
      menuBtn.append(
        el("span", { class: "bar", "aria-hidden": "true" }),
        el("span", { class: "bar", "aria-hidden": "true" }),
        el("span", { class: "bar", "aria-hidden": "true" })
      );

      var mobileMenu = el("div", { class: "mobile-menu", id: mobileId, hidden: "" });
      var mobileNav = el("nav", { class: "mobile-nav", "aria-label": navLabel });
      var mobileActions = el("div", { class: "mobile-actions" });
      mobileActions.appendChild(el("slot", { name: "mactions" }));
      mobileMenu.append(mobileNav, mobileActions);

      wrap.append(brand, nav, controls, actions, menuBtn);
      header.append(wrap, line);
      root.append(style, hostStateStyle, header, mobileMenu, pending);

      this.header = header;
      this.wrap = wrap;
      this.nav = nav;
      this.menuBtn = menuBtn;
      this.mobileMenu = mobileMenu;
      this.mobileNav = mobileNav;
      this.mobileActions = mobileActions;
      this.hostStateStyle = hostStateStyle;
      this.groups = [];
      this._groupNodes = [];
      this.openGroup = -1;
      this.mobileOpen = false;
      this._hasNav = false;
      this._placing = false;
      this._bodyLocked = false;
      this._prevBodyOverflow = "";
      this.narrow = window.matchMedia("(max-width: 900px)");

      var self = this;
      pending.addEventListener("slotchange", function () {
        if (self._placing) return;
        var unassigned = pending.assignedElements();
        if (unassigned.length !== self._groupNodes.length) { self.place(); return; }
        for (var i = 0; i < unassigned.length; i++) {
          if (unassigned[i] !== self._groupNodes[i]) { self.place(); return; }
        }
      });
      controls.addEventListener("slotchange", function () {
        wrap.classList.toggle("has-controls", controls.assignedElements().length > 0);
      });
      nav.addEventListener("keydown", function (e) { self._onNavKeydown(e); });
      nav.addEventListener("focusout", function (e) { self._onNavFocusout(e); });
      menuBtn.addEventListener("click", function () { self.toggleMobile(); });
      menuBtn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" && self.mobileOpen) {
          e.preventDefault();
          self._focusFirstMobileItem();
        }
      });
      mobileMenu.addEventListener("click", function (e) { self._onMobileMenuClick(e); });

      this._onMediaChange = function () {
        self.closeDesktop(false);
        self.closeMobile(false);
        self._assignSlots();
      };
      this._onDocClick = function (e) {
        if (self.openGroup < 0) return;
        var g = self.groups[self.openGroup];
        var path = e.composedPath ? e.composedPath() : [];
        if (g && path.indexOf(g.el) >= 0) return;
        self.closeDesktop(false);
      };
      this._onDocKeydown = function (e) {
        if (e.key !== "Escape") return;
        if (self.mobileOpen) {
          e.preventDefault();
          self.closeMobile(true);
        } else if (self.openGroup >= 0) {
          e.preventDefault();
          self.closeDesktop(true);
        }
      };
      this._onViewportChange = function () {
        if (self.openGroup >= 0) self._positionPanel(self.openGroup);
        if (self.mobileOpen) self._positionMobileMenu();
      };
      this._observer = new MutationObserver(function (records) {
        if (self._placing) return;
        for (var i = 0; i < records.length; i++) {
          if (self._isRelevantMutation(records[i])) {
            self.place();
            return;
          }
        }
      });

      this._bind();
      this.place();
    }

    _bind() {
      if (this._active) return;
      this._active = true;
      this.narrow.addEventListener("change", this._onMediaChange);
      document.addEventListener("click", this._onDocClick);
      document.addEventListener("keydown", this._onDocKeydown);
      window.addEventListener("resize", this._onViewportChange);
      window.addEventListener("scroll", this._onViewportChange, { passive: true });
      this._observer.observe(this, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: OBS_ATTRS,
        characterData: true,
      });
    }

    disconnectedCallback() {
      if (this._active) {
        this._active = false;
        this.narrow.removeEventListener("change", this._onMediaChange);
        document.removeEventListener("click", this._onDocClick);
        document.removeEventListener("keydown", this._onDocKeydown);
        window.removeEventListener("resize", this._onViewportChange);
        window.removeEventListener("scroll", this._onViewportChange);
        if (this._observer) this._observer.disconnect();
      }
      this.closeDesktop(false);
      this.closeMobile(false);
    }

    _isRelevantMutation(record) {
      var target = record.target;
      if (target === this) return record.type === "childList";
      var top = target;
      while (top && top.parentNode !== this) top = top.parentNode;
      if (!top || top.nodeType !== 1) return false;
      if (isReservedSlot(top)) {
        return record.type === "attributes" && target === top && record.attributeName === "slot";
      }
      if (isNavGroup(top)) return true;
      return record.type === "attributes" && target === top &&
        (record.attributeName === "data-style" || record.attributeName === "data-icon" || record.attributeName === "slot");
    }

    _syncHostElevation() {
      var open = this.openGroup >= 0 || this.mobileOpen;
      this.hostStateStyle.textContent = open ? ":host { z-index: 40 !important; }" : "";
    }

    _lockBody(lock) {
      if (lock && !this._bodyLocked) {
        this._prevBodyOverflow = document.body ? document.body.style.overflow : "";
        if (document.body) document.body.style.overflow = "hidden";
        this._bodyLocked = true;
      } else if (!lock && this._bodyLocked) {
        if (document.body) document.body.style.overflow = this._prevBodyOverflow;
        this._bodyLocked = false;
      }
    }

    _getDesktopNavItems() {
      var items = [];
      var children = this.nav.children;
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        if (child.classList.contains("group")) {
          var btn = child.querySelector(".group-btn");
          if (btn) items.push(btn);
        } else if (child.tagName.toLowerCase() === "slot") {
          var assigned = child.assignedElements();
          for (var j = 0; j < assigned.length; j++) items.push(assigned[j]);
        }
      }
      return items;
    }

    _onNavKeydown(e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var path = e.composedPath ? e.composedPath() : [];
      var target = path[0];
      var items = this._getDesktopNavItems();
      var idx = items.indexOf(target);
      if (idx < 0 || items.length < 2) return;
      e.preventDefault();
      if (this.openGroup >= 0) this.closeDesktop(false);
      var delta = e.key === "ArrowRight" ? 1 : -1;
      var next = items[(idx + delta + items.length) % items.length];
      if (next && next.focus) next.focus();
    }

    _onNavFocusout(e) {
      if (this.openGroup < 0) return;
      var next = e.relatedTarget;
      if (!next) return;
      var g = this.groups[this.openGroup];
      if (g && g.el.contains(next)) return;
      this.closeDesktop(false);
    }

    _positionPanel(index) {
      var g = this.groups[index];
      if (!g || g.panel.hidden) return;
      var headerRect = this.header.getBoundingClientRect();
      var btnRect = g.btn.getBoundingClientRect();
      var vw = document.documentElement.clientWidth || window.innerWidth;
      var panelW = g.panel.offsetWidth;
      var desired = btnRect.left - headerRect.left;
      var minLeft = Math.max(0, 24 - headerRect.left);
      var maxLeft = Math.max(minLeft, vw - headerRect.left - panelW - 24);
      var clamped = Math.max(minLeft, Math.min(desired, maxLeft));
      g.panel.style.left = Math.round(clamped) + "px";
      var avail = Math.floor(window.innerHeight - headerRect.bottom - 16);
      g.panel.style.maxHeight = avail > 140 ? avail + "px" : "";
    }

    openDesktop(index) {
      if (index < 0 || index >= this.groups.length) return;
      if (this.openGroup >= 0 && this.openGroup !== index) this.closeDesktop(false);
      var g = this.groups[index];
      this.openGroup = index;
      g.btn.setAttribute("aria-expanded", "true");
      g.panel.hidden = false;
      this._syncHostElevation();
      this._positionPanel(index);
    }

    closeDesktop(restoreFocus) {
      if (this.openGroup < 0) return;
      var g = this.groups[this.openGroup];
      this.openGroup = -1;
      if (g) {
        g.btn.setAttribute("aria-expanded", "false");
        g.panel.hidden = true;
      }
      this._syncHostElevation();
      if (restoreFocus && g && g.btn) g.btn.focus();
    }

    toggleDesktop(index) {
      if (this.openGroup === index) {
        this.closeDesktop(false);
      } else {
        this.openDesktop(index);
      }
    }

    _focusPanelLink(index, pos) {
      var g = this.groups[index];
      if (!g) return;
      var links = g.panel.querySelectorAll("a");
      if (!links.length) return;
      var target = pos < 0 ? links[links.length - 1] : links[Math.min(pos, links.length - 1)];
      if (target) target.focus();
    }

    _onPanelKeydown(index, e) {
      var g = this.groups[index];
      if (!g) return;
      var links = Array.prototype.slice.call(g.panel.querySelectorAll("a"));
      if (!links.length) return;
      var path = e.composedPath ? e.composedPath() : [];
      var idx = links.indexOf(path[0]);
      if (idx < 0) return;
      var cols = g.columns;
      var regularCount = g.regularCount;
      var next = -1;

      if (e.key === "ArrowRight") {
        next = Math.min(links.length - 1, idx + 1);
      } else if (e.key === "ArrowLeft") {
        next = Math.max(0, idx - 1);
      } else if (e.key === "ArrowDown") {
        if (idx < regularCount) {
          if (idx + cols < regularCount) {
            next = idx + cols;
          } else if (links.length > regularCount) {
            next = regularCount;
          }
        } else if (idx + 1 < links.length) {
          next = idx + 1;
        }
      } else if (e.key === "ArrowUp") {
        if (idx < regularCount) {
          if (idx - cols >= 0) next = idx - cols;
        } else if (idx > regularCount) {
          next = idx - 1;
        } else if (regularCount > 0) {
          next = regularCount - 1;
        }
      } else if (e.key === "Home") {
        next = 0;
      } else if (e.key === "End") {
        next = links.length - 1;
      } else {
        return;
      }

      e.preventDefault();
      if (next >= 0 && links[next]) links[next].focus();
    }

    _positionMobileMenu() {
      var bottom = Math.max(0, Math.round(this.header.getBoundingClientRect().bottom));
      this.mobileMenu.style.top = bottom + "px";
    }

    openMobile() {
      if (this.mobileOpen || !this._hasNav || !this.narrow.matches) return;
      this.closeDesktop(false);
      this.mobileOpen = true;
      this.menuBtn.setAttribute("aria-expanded", "true");
      this._positionMobileMenu();
      this.mobileMenu.hidden = false;
      this._syncHostElevation();
      this._lockBody(true);
    }

    closeMobile(restoreFocus) {
      if (!this.mobileOpen) return;
      this.mobileOpen = false;
      this.menuBtn.setAttribute("aria-expanded", "false");
      this.mobileMenu.hidden = true;
      this._lockBody(false);
      this._syncHostElevation();
      if (restoreFocus && this.menuBtn) this.menuBtn.focus();
    }

    toggleMobile() {
      if (this.mobileOpen) {
        this.closeMobile(false);
      } else {
        this.openMobile();
      }
    }

    _focusFirstMobileItem() {
      var children = this.mobileNav.children;
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        if (child.classList.contains("mgroup")) {
          var btn = child.querySelector(".mgroup-btn");
          if (btn) { btn.focus(); return; }
        } else if (child.tagName.toLowerCase() === "slot") {
          var assigned = child.assignedElements();
          if (assigned.length && assigned[0].focus) { assigned[0].focus(); return; }
        }
      }
    }

    _onMobileMenuClick(e) {
      var path = e.composedPath ? e.composedPath() : [];
      for (var i = 0; i < path.length; i++) {
        var node = path[i];
        if (node === this.mobileMenu) break;
        if (!node || node.nodeType !== 1) continue;
        if (node.getAttribute("aria-disabled") === "true") return;
        var tag = node.tagName.toLowerCase();
        if (tag === "a" || node.hasAttribute("data-style")) {
          this.closeMobile(false);
          return;
        }
      }
    }

    _buildDesktopGroup(groupEl, index) {
      var self = this;
      var label = (groupEl.getAttribute("label") || "").trim();
      var cols = groupEl.getAttribute("columns") === "2" ? 2 : 1;
      var current = groupEl.getAttribute("aria-current");
      var panelId = this._uid + "-p-" + index;

      var groupWrap = el("div", { class: "group" });
      var btnProps = {
        type: "button",
        class: "group-btn",
        "aria-expanded": "false",
        "aria-controls": panelId,
      };
      if (current) btnProps["aria-current"] = current;
      var btn = el("button", btnProps);
      btn.append(
        el("span", { class: "group-label" }, label),
        el("span", { class: "caret", "aria-hidden": "true" }, "\u25be")
      );

      var panel = el("div", {
        class: cols === 2 ? "panel cols-2" : "panel",
        id: panelId,
        hidden: "",
      });
      var grid = el("div", { class: "panel-grid" });
      var anchors = Array.prototype.slice.call(groupEl.querySelectorAll("a"));
      var regular = [];
      var allLinks = [];
      anchors.forEach(function (a) {
        if (a.hasAttribute("data-all")) {
          allLinks.push(a);
        } else {
          regular.push(a);
        }
      });

      regular.forEach(function (a) {
        var link = buildItemLink(a, "item");
        link.addEventListener("click", function () { self.closeDesktop(false); });
        grid.appendChild(link);
      });
      if (cols === 2 && regular.length % 2 === 1) {
        grid.appendChild(el("div", { class: "item-empty", "aria-hidden": "true" }));
      }
      if (regular.length > 0) panel.appendChild(grid);
      allLinks.forEach(function (a) {
        var foot = buildAllLink(a, "panel-all");
        foot.addEventListener("click", function () { self.closeDesktop(false); });
        panel.appendChild(foot);
      });

      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        self.toggleDesktop(index);
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          self.toggleDesktop(index);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          self.openDesktop(index);
          self._focusPanelLink(index, 0);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          self.openDesktop(index);
          self._focusPanelLink(index, -1);
        }
      });
      panel.addEventListener("keydown", function (e) {
        self._onPanelKeydown(index, e);
      });

      groupWrap.append(btn, panel);
      return { el: groupWrap, btn: btn, panel: panel, columns: cols, regularCount: regular.length };
    }

    _buildMobileGroup(groupEl, index) {
      var label = (groupEl.getAttribute("label") || "").trim();
      var current = groupEl.getAttribute("aria-current");
      var panelId = this._uid + "-mp-" + index;

      var wrap = el("div", { class: "mgroup" });
      var btnProps = {
        type: "button",
        class: "mgroup-btn",
        "aria-expanded": "false",
        "aria-controls": panelId,
      };
      if (current) btnProps["aria-current"] = current;
      var btn = el("button", btnProps);
      btn.append(
        el("span", { class: "group-label" }, label),
        el("span", { class: "caret", "aria-hidden": "true" }, "\u25be")
      );

      var panel = el("div", { class: "mgroup-panel", id: panelId, hidden: "" });
      var anchors = Array.prototype.slice.call(groupEl.querySelectorAll("a"));
      var regular = [];
      var allLinks = [];
      anchors.forEach(function (a) {
        if (a.hasAttribute("data-all")) {
          allLinks.push(a);
        } else {
          regular.push(a);
        }
      });
      regular.forEach(function (a) {
        panel.appendChild(buildItemLink(a, "mitem"));
      });
      allLinks.forEach(function (a) {
        panel.appendChild(buildAllLink(a, "mgroup-all"));
      });

      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", expanded ? "false" : "true");
        panel.hidden = expanded;
      });

      wrap.append(btn, panel);
      return wrap;
    }

    _assignSlots() {
      var outer = this._placing;
      this._placing = true;
      try {
        var kids = Array.prototype.slice.call(this.children);
        var narrow = this.narrow.matches;
        var hasNav = this._hasNav;
        var plainIndex = 0;
        var actionCount = 0;

        kids.forEach(function (k) {
          if (isReservedSlot(k)) return;
          if (isNavGroup(k)) {
            if (k.hasAttribute("slot")) k.removeAttribute("slot");
            return;
          }
          if (k.hasAttribute("data-style")) {
            actionCount++;
            var actionTarget = narrow && hasNav ? "mactions" : "actions";
            if (k.getAttribute("slot") !== actionTarget) k.setAttribute("slot", actionTarget);
            return;
          }
          var navTarget = (narrow ? "mnav-" : "nav-") + plainIndex;
          plainIndex++;
          if (k.getAttribute("slot") !== navTarget) k.setAttribute("slot", navTarget);
          ensureGithubIcon(k);
        });

        this.wrap.classList.toggle("no-nav", !hasNav);
        this.mobileActions.hidden = actionCount === 0;
      } finally {
        if (!outer) {
          if (this._observer) this._observer.takeRecords();
          this._placing = false;
        }
      }
    }

    // Rebuilds desktop and phone navigation from light-DOM children while keeping live links and buttons in slots.
    place() {
      if (this._placing) return;
      this._placing = true;
      try {
        this.closeDesktop(false);
        this.nav.textContent = "";
        this.mobileNav.textContent = "";
        this.groups = [];
        this._groupNodes = [];

        var kids = Array.prototype.slice.call(this.children);
        var groupIndex = 0;
        var plainIndex = 0;
        var self = this;

        kids.forEach(function (k) {
          if (isReservedSlot(k) || k.hasAttribute("data-style")) return;
          if (isNavGroup(k)) {
            var g = self._buildDesktopGroup(k, groupIndex);
            self.groups.push(g);
            self._groupNodes.push(k);
            self.nav.appendChild(g.el);
            self.mobileNav.appendChild(self._buildMobileGroup(k, groupIndex));
            groupIndex++;
            return;
          }
          self.nav.appendChild(el("slot", { name: "nav-" + plainIndex }));
          self.mobileNav.appendChild(el("slot", { name: "mnav-" + plainIndex }));
          plainIndex++;
        });

        this._hasNav = groupIndex > 0 || plainIndex > 0;
        if (!this._hasNav) this.closeMobile(false);
        this._assignSlots();
      } finally {
        if (this._observer) this._observer.takeRecords();
        this._placing = false;
      }
    }
  }

  if (!customElements.get("sternbild-product-header")) {
    customElements.define("sternbild-product-header", SternbildProductHeader);
  }
})();

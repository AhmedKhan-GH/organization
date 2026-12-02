/*
 * <sternbild-footer>: the shared footer of a Sternbild product site or docs site. The organization site serves this one
 * file, so a change here updates every site that embeds it.
 *
 *   <script src="https://ahmedkhan-gh.github.io/organization/shared/sternbild-footer.js"></script>
 *   <sternbild-footer data-product="caliper" data-home="./"
 *       data-license="Apache 2.0"
 *       data-license-href="https://github.com/AhmedKhan-GH/caliper/blob/main/LICENSE">
 *     <a href="./">Caliper</a>
 *   </sternbild-footer>
 *
 * Attributes (data-<name> takes precedence over bare <name>):
 *   data-product       Application key ("atlas", "alidade", "astrolabe", "compass", or "caliper", case-insensitive).
 *                      Selects the default product name, icon, and display typeface with zero letter spacing.
 *   data-name          Optional product name override. Defaults to the product's canonical name.
 *   data-home          URL opened by the product icon and name. Defaults to "./".
 *   data-icon          Optional icon URL override. Defaults to the product's Minerals web SVG when data-product matches.
 *   data-license       Optional license label (for example, "Apache 2.0"). Shown only when data-license-href is also set.
 *   data-license-href  Optional license URL. Shown only when data-license is also set.
 *
 * Light-DOM children stay hidden once the shadow root attaches and serve as the fallback when JavaScript does not run.
 */
(function () {
  var ORG = "https://ahmedkhan-gh.github.io/organization";
  var PLEX = "Sternbild Footer Plex";
  var DISPLAY = "Sternbild Footer Display";
  var FIRST_YEAR = 2026;
  var year = new Date().getFullYear();
  var years = year > FIRST_YEAR ? FIRST_YEAR + "\u2013" + year : String(FIRST_YEAR);
  var COPYRIGHT = "Copyright \u00a9 " + years + " Sternbild Organization, Inc.";
  var PRODUCTS = {
    atlas: {
      name: "Atlas",
      family: "Sternbild Footer Atlas",
      localFamily: "Atlas Display",
      file: "AtlasDisplay-Regular.woff2",
    },
    alidade: {
      name: "Alidade",
      family: "Sternbild Footer Alidade",
      localFamily: "Alidade Display",
      file: "AlidadeDisplay-Regular.woff2",
    },
    astrolabe: {
      name: "Astrolabe",
      family: "Sternbild Footer Astrolabe",
      localFamily: "Astrolabe Display",
      file: "AstrolabeDisplay-Regular.woff2",
    },
    compass: {
      name: "Compass",
      family: "Sternbild Footer Compass",
      localFamily: "Compass Display",
      file: "CompassDisplay-Regular.woff2",
    },
    caliper: {
      name: "Caliper",
      family: "Sternbild Footer Caliper",
      localFamily: "Caliper Display",
      file: "CaliperDisplay-Regular.woff2",
    },
  };

  // Font faces do not work from inside a shadow root, so the faces go into the document, once. A face downloads only
  // when a page uses it.
  function ensureFonts() {
    if (!document.head || document.getElementById("sternbild-footer-fonts")) return;
    var face = document.createElement("style");
    face.id = "sternbild-footer-fonts";
    var faces = [
      [PLEX, "IBMPlexSansCondensed-Regular.ttf", "truetype"],
      [DISPLAY, "SternbildDisplay-Regular.woff2", "woff2"],
    ];
    Object.keys(PRODUCTS).forEach(function (key) {
      faces.push([PRODUCTS[key].family, PRODUCTS[key].file, "woff2"]);
    });
    face.textContent = faces.map(function (f) {
      return '@font-face { font-family: "' + f[0] + '"; src: url("' + ORG + "/assets/fonts/" + f[1] + '") format("' +
        f[2] + '"); font-display: swap; }';
    }).join("\n");
    document.head.appendChild(face);
  }
  ensureFonts();

  var CSS = [
    ":host { display: block; -webkit-font-smoothing: antialiased; }",
    "* { box-sizing: border-box; }",
    "a { color: inherit; text-decoration: none; }",
    "a:focus-visible { outline: 1px solid #b38b59; outline-offset: 3px; }",
    "img { display: block; }",
    ".site-foot { border-top: 1px solid var(--sb-footer-rule, var(--caliper-aqua-rule, var(--rule-faint, #2c2b28)));",
    "  background: transparent; padding: 28px 0; }",
    ".inner { zoom: var(--s-text, 1); width: 100%; max-width: calc(1040px * var(--s-wide, 1) / var(--s-text, 1) + 64px);",
    "  margin: 0 auto; padding: 0 32px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }",
    ".foot-brand { display: inline-flex; align-items: center; gap: 12px; }",
    ".foot-brand img { width: 28px; height: 28px; flex: none; }",
    '.foot-name { padding-top: 2px; font: 22.5px/1 var(--sb-footer-font, "' + DISPLAY + '", "Sternbild Display"), "' +
      PLEX + '", "Plex Condensed", sans-serif;',
    '  letter-spacing: var(--sb-footer-tracking, .22em); font-kerning: normal; font-feature-settings: "kern" 1;',
    "  font-synthesis: none; text-transform: uppercase; color: #e8e0d0; }",
    '.foot-nav { display: flex; align-items: center; gap: 28px; font: 15px/1 "' + PLEX +
      '", "Plex Condensed", -apple-system, "Helvetica Neue", sans-serif; color: #8f897c; }',
    ".foot-nav a { transition: color .15s; }",
    ".foot-nav a:hover, .foot-nav a:focus-visible { color: #e8e0d0; }",
    "@media (max-width: 760px) {",
    "  .inner { padding: 0 16px; flex-direction: column; align-items: flex-start; gap: 20px; }",
    "  .foot-nav { flex-wrap: wrap; gap: 12px 24px; }",
    "}",
    "@media (prefers-reduced-motion: reduce) {",
    "  .foot-nav a { transition: none; }",
    "}",
  ].join("\n");

  function el(tag, props, text) {
    var e = document.createElement(tag);
    for (var k in props) e.setAttribute(k, props[k]);
    if (text) e.textContent = text;
    return e;
  }

  function readAttr(node, name) {
    var dataName = "data-" + name;
    if (node.hasAttribute(dataName)) return node.getAttribute(dataName);
    return node.getAttribute(name);
  }

  class SternbildFooter extends HTMLElement {
    static get observedAttributes() {
      return [
        "data-product", "product",
        "data-name", "name",
        "data-home", "home",
        "data-icon", "icon",
        "data-license", "license",
        "data-license-href", "license-href",
      ];
    }

    connectedCallback() {
      ensureFonts();
      if (!this.shadowRoot) {
        var root = this.attachShadow({ mode: "open" });
        var style = el("style");
        style.textContent = CSS;
        this._foot = el("footer", { class: "site-foot" });
        root.append(style, this._foot);
      }
      this._render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (oldValue === newValue) return;
      if (this.isConnected && this.shadowRoot) this._render();
    }

    _render() {
      var foot = this._foot;
      if (!foot) return;

      var productKey = (readAttr(this, "product") || "").trim().toLowerCase();
      var entry = Object.prototype.hasOwnProperty.call(PRODUCTS, productKey) ? PRODUCTS[productKey] : null;

      if (entry) {
        foot.style.setProperty(
          "--sb-footer-font",
          '"' + entry.family + '", "' + entry.localFamily + '", "' + DISPLAY + '"'
        );
        foot.style.setProperty("--sb-footer-tracking", "0");
      } else {
        foot.style.removeProperty("--sb-footer-font");
        foot.style.removeProperty("--sb-footer-tracking");
      }

      var rawName = readAttr(this, "name");
      var name = rawName && rawName.trim() ? rawName.trim() : (entry ? entry.name : "");
      var rawHome = readAttr(this, "home");
      var home = rawHome && rawHome.trim() ? rawHome.trim() : "./";
      var rawIcon = (readAttr(this, "icon") || "").trim();
      var icon = rawIcon || (entry ? ORG + "/assets/" + productKey + "-icon-minerals-web.svg" : "");
      var license = (readAttr(this, "license") || "").trim();
      var licenseHref = (readAttr(this, "license-href") || "").trim();
      var hasLicense = Boolean(license && licenseHref);

      var inner = el("div", { class: "inner" });
      var brand = el("a", { class: "foot-brand", href: home });
      if (icon) {
        brand.appendChild(el("img", { src: icon, width: "28", height: "28", alt: "" }));
      }
      var nameEl = el("span", { class: "foot-name" });
      nameEl.textContent = name;
      brand.appendChild(nameEl);
      inner.appendChild(brand);

      var nav = hasLicense
        ? el("nav", { class: "foot-nav", "aria-label": "Footer" })
        : el("div", { class: "foot-nav" });
      if (hasLicense) {
        nav.appendChild(el("a", { href: licenseHref }, license));
      }
      nav.appendChild(el("span", { class: "foot-copy" }, COPYRIGHT));
      inner.appendChild(nav);

      foot.textContent = "";
      foot.appendChild(inner);
    }
  }

  class SternbildCopyright extends HTMLElement {
    connectedCallback() {
      this.textContent = COPYRIGHT;
    }
  }

  if (!customElements.get("sternbild-footer")) customElements.define("sternbild-footer", SternbildFooter);
  if (!customElements.get("sternbild-copyright")) customElements.define("sternbild-copyright", SternbildCopyright);
})();

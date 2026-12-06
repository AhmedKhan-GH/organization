/*
 * <sternbild-bar>: the Sternbild header bar. The organization site serves this one file, so a change here updates
 * every Sternbild site.
 *
 *   <script src="https://ahmedkhan-gh.github.io/organization/shared/sternbild-bar.js"></script>
 *   <sternbild-bar variant="product"><a href="https://ahmedkhan-gh.github.io/organization/">Sternbild</a></sternbild-bar>
 *
 * The bar has two variants:
 *   main     The organization site's header: 64 px tall, with the 29 px lockup 48 px from the left edge and the right side inset 48 px too, with Apps, Research, Careers, Assets, Newsletter, Sign In, Subscribe and Join Org.
 *            At 899 px and narrower it hides the text links and keeps Sign In, Subscribe and Join Org, because the full
 *            row needs about 850 px. At 649 px and narrower it shows only the lockup and Join Org. The organization site uses it with "sticky".
 *   product  The bar above a product site's own header, with Sign In, Subscribe and Join Org. It is 52 px tall with a 1 px
 *            rule. Both sides are inset 48 px, 16 px inside the product header's 32 px sides, so the parent brand
 *            reads as slightly inside its product on the left and the right. At 760 px and narrower the buttons are smaller, and at 460 px and narrower the lockup has a row
 *            and the buttons share a second row.
 * The lockup links to the organization site, so the bar needs no separate link to it. Subscribe is for customers and
 * leads to the plans (for now a placeholder page on the organization site), Sign In to the one Sternbild account on
 * sternbild.ai, and Join to membership (for now a placeholder page on the organization site). Every site emphasizes Join Org: Sternbild is an organization for people first,
 * and joining it and spreading its message comes before buying its services.
 * The link inside the tag is the fallback for a page without JavaScript. The attribute "sticky" keeps the bar at the
 * top of the window.
 *
 * Modifiers:
 *   audience="internal"  For internal sites, such as private company tools. The product bar shows an "Internal" label
 *                        in place of Subscribe and Join, because internal readers are not invited to join.
 */
(function () {
  var ORG = "https://ahmedkhan-gh.github.io/organization";
  // Account endpoints: sternbild.org is the organization people join, sternbild.ai the services they buy,
  // with one Sternbild account behind both. Subscribe and Join go to placeholder pages on this site until the live
  // pages at sternbild.ai/pricing and sternbild.org/join exist. Then SUBSCRIBE and JOIN change back to those addresses
  // (see docs/asset-references.md).
  var SIGN_IN = "https://sternbild.ai/login";
  var SUBSCRIBE = ORG + "/subscribe/";
  var JOIN = ORG + "/join/";
  var FONT = "Sternbild Bar Plex";
  var LOCKUP = ORG + "/assets/sternbild-lockup.svg";
  // The organization's pages on other networks, shown as small marks before Sign In.
  var SOCIAL = [
    { label: "Sternbild on LinkedIn", href: "https://www.linkedin.com/company/sternbild/", icon: "linkedin" },
    { label: "Sternbild on GitHub", href: "https://github.com/sternbild-org", icon: "github" },
  ];
  var C = { deep: "#12110f", rule: "#2c2b28", parchment: "#e8e0d0", secondary: "#c1baaa", bronze: "#b38b59" };

  // Font faces do not work from inside a shadow root, so the face goes into the document, once.
  if (!document.getElementById("sternbild-bar-fonts")) {
    var face = document.createElement("style");
    face.id = "sternbild-bar-fonts";
    face.textContent =
      '@font-face { font-family: "' + FONT + '"; src: url("' + ORG +
      '/assets/fonts/IBMPlexSansCondensed-Regular.ttf") format("truetype"); font-display: swap; }';
    document.head.appendChild(face);
  }

  var COMMON = [
    ":host { display: block; }",
    ":host([sticky]) { position: sticky; top: 0; z-index: 20; }",
    "* { box-sizing: border-box; }",
    "a { color: inherit; text-decoration: none; }",
    "a:focus-visible { outline: 1px solid " + C.bronze + "; outline-offset: 3px; }",
    ".row { display: flex; align-items: center; }",
    ".brand { display: flex; align-items: center; transition: opacity .15s; }",
    ".brand:hover { opacity: .78; }",
    ".brand img { display: block; max-width: 100%; width: auto; }",
    ".off { opacity: .45; cursor: not-allowed; user-select: none; }",
    ".signin { color: " + C.secondary + "; font: 12px/1 \"" + FONT + "\", -apple-system, \"Helvetica Neue\", sans-serif; letter-spacing: .16em;",
    "  text-transform: uppercase; white-space: nowrap; }",
    ".signin:hover, .signin:focus-visible { color: " + C.parchment + "; }",
    ".btn { display: inline-flex; align-items: center; height: 30px; padding: 0 14px; white-space: nowrap;",
    '  font: 12px/1 "' + FONT + '", -apple-system, "Helvetica Neue", sans-serif; letter-spacing: .16em; text-transform: uppercase; }',
    // The emphasized button is filled parchment; the other is a dark solid with a fine border. Neither is transparent.
    ".btn.primary { background: " + C.parchment + "; color: " + C.deep + "; border: 1px solid " + C.parchment + "; }",
    ".btn.primary:hover, .btn.primary:focus-visible { background: #f6f0e4; border-color: #f6f0e4; }",
    ".btn.secondary { background: #1f1e1b; color: " + C.parchment + "; border: 1px solid #3a3833; }",
    ".btn.secondary:hover, .btn.secondary:focus-visible { background: #2a2925; }",
    ".social { display: inline-flex; align-items: center; gap: 14px; }",
    ".social a { display: inline-flex; color: " + C.secondary + "; transition: color .15s; }",
    ".social a:hover, .social a:focus-visible { color: " + C.parchment + "; }",
    ".social svg { display: block; width: 16px; height: 16px; }",
    ".join { display: inline-flex; align-items: center; background: " + C.parchment + "; color: " + C.deep + ";",
    '  font: 12px/1 "' + FONT + '", -apple-system, "Helvetica Neue", sans-serif; letter-spacing: .16em; text-transform: uppercase; white-space: nowrap; }',
  ].join("\n");

  var MAIN = [
    ":host { --bar-h: 64px; }",
    "header { background: rgba(18, 17, 15, .82); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);",
    "  border-bottom: 1px solid " + C.rule + "; }",
    // Both sides are inset 48 px, the same as the parent bar above a product (see PRODUCT).
    ".row { gap: 30px; height: var(--bar-h); padding: 0 48px; }",
    ".brand img { height: 29px; }",
    "nav { display: flex; align-items: center; gap: 28px; margin-left: auto; color: " + C.secondary + ";",
    '  font: 13px/1 "' + FONT + '", -apple-system, "Helvetica Neue", sans-serif; letter-spacing: .18em; text-transform: uppercase; }',
    'nav a:hover, nav a[aria-current="page"] { color: ' + C.parchment + "; }",
    ".cta { display: inline-flex; align-items: center; height: 30px; padding: 0 14px; margin-left: 4px;",
    "  border: 1px solid " + C.parchment + "; color: " + C.parchment + ";",
    '  font: 12px/1 "' + FONT + '", -apple-system, "Helvetica Neue", sans-serif; letter-spacing: .16em; white-space: nowrap; }',
    ".join { height: 30px; padding: 0 14px; margin-left: 4px; }",
    // The two buttons sit 10 px apart, closer than the 28 px between the links.
    ".cta + .join { margin-left: -18px; }",
    "@media (max-width: 899px) {",
    "  nav > :not(.signin):not(.cta):not(.join) { display: none; }",
    "}",
    "@media (max-width: 649px) {",
    "  .row { gap: 16px; padding: 0 32px; }",
    "  nav > :not(.join) { display: none; }",
    "}",
  ].join("\n");

  var PRODUCT = [
    ":host { --bar-h: 52px; }",
    "header { background: " + C.deep + "; border-bottom: 1px solid " + C.rule + "; }",
    // The product header below has 32 px sides. Both sides here are 16 px further in (48 px), so the parent brand reads
    // as slightly inside its product on the left and the right. At 900 px and narrower both step down by 16 px.
    ".row { height: var(--bar-h); padding: 0 48px; }",
    ".brand { display: inline-flex; }",
    ".brand img { height: 29px; flex: none; }",
    ".cta { margin-left: auto; display: inline-flex; align-items: center; height: 30px; padding: 0 14px;",
    "  border: 1px solid " + C.parchment + "; color: " + C.parchment + ';',
    '  font: 12px/1 "' + FONT + '", -apple-system, "Helvetica Neue", sans-serif; letter-spacing: .16em; text-transform: uppercase;',
    "  white-space: nowrap; transition: background .15s; }",
    ".cta:hover, .cta:focus-visible { background: rgba(232, 224, 208, .1); }",
    ".join { height: 30px; padding: 0 14px; }",
    ".cta + .join { margin-left: 10px; }",
    ".social { margin-left: auto; margin-right: 22px; }",
    ".signin { margin-left: auto; margin-right: 22px; }",
    ".social + .signin { margin-left: 0; }",
    ".signin + .cta { margin-left: 0; }",
    ".tag { margin-left: auto; display: inline-flex; align-items: center; height: 30px; padding: 0 14px;",
    "  border: 1px solid " + C.rule + "; color: " + C.secondary + ";",
    '  font: 12px/1 "' + FONT + '", -apple-system, "Helvetica Neue", sans-serif; letter-spacing: .16em; text-transform: uppercase;',
    "  white-space: nowrap; user-select: none; }",
    "@media (max-width: 900px) {",
    "  .row { padding: 0 32px; }",
    "}",
    "@media (max-width: 760px) {",
    "  .social { display: none; }",
    "  .social + .signin { margin-left: auto; }",
    "  .cta, .join, .tag { padding: 0 12px; }",
    "  .cta + .join { margin-left: 8px; }",
    "}",
    "@media (max-width: 460px) {",
    "  .row { height: auto; flex-wrap: wrap; padding: 6px 32px 12px; }",
    "  .brand { flex-basis: 100%; height: 44px; }",
    "  .join, .cta { flex: 1; justify-content: center; margin-top: 4px; }",
    "  .signin { flex-basis: 100%; order: 3; margin: 10px 0 0; text-align: center; }",
    "  .cta { margin-left: 0; }",
    "}",
  ].join("\n");

  var LINKS = [
    { text: "Apps", href: ORG + "/#apps" },
    { text: "Research", href: ORG + "/research/" },
    { text: "Careers", href: ORG + "/careers/" },
    { text: "Assets", href: ORG + "/assets/" },
  ];

  function here() {
    return location.origin + location.pathname.replace(/\/index\.html$/, "/");
  }

  function el(tag, props, text) {
    var e = document.createElement(tag);
    for (var k in props) e.setAttribute(k, props[k]);
    if (text) e.textContent = text;
    return e;
  }

  var ICONS = {
    // GitHub's mark (Octicons, MIT licence).
    github: '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    // LinkedIn's "in" mark, used to link to the organization's page.
    linkedin: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="2.5" fill="currentColor"/><g fill="' + C.deep + '"><rect x="3" y="6.2" width="2.3" height="6.8"/><circle cx="4.15" cy="3.9" r="1.35"/><path d="M7 6.2h2.2v.95c.32-.6 1.1-1.12 2.25-1.12 2.35 0 2.75 1.5 2.75 3.45V13h-2.3V9.9c0-.85-.02-1.9-1.2-1.9-1.2 0-1.38.9-1.38 1.85V13H7z"/></g></svg>',
  };

  function social() {
    var box = el("span", { class: "social" });
    SOCIAL.forEach(function (item) {
      var a = el("a", { href: item.href, target: "_blank", rel: "noopener", "aria-label": item.label, title: item.label });
      a.innerHTML = ICONS[item.icon];
      box.appendChild(a);
    });
    return box;
  }

  function disabled(text, cls) {
    return el("span", { class: cls, role: "link", "aria-disabled": "true", title: "Opens soon" }, text);
  }

  class SternbildBar extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      var product = this.getAttribute("variant") === "product";
      var internal = this.getAttribute("audience") === "internal";
      var root = this.attachShadow({ mode: "open" });
      var style = el("style");
      style.textContent = COMMON + "\n" + (product ? PRODUCT : MAIN);

      var row = el("div", { class: "row" });
      var brand = el("a", { class: "brand", href: ORG + (product ? "/" : "/#top") });
      brand.appendChild(el("img", { src: LOCKUP, alt: "Sternbild", width: "161", height: "29" }));
      row.appendChild(brand);

      if (product && internal) {
        row.appendChild(el("span", { class: "tag" }, "Internal"));
      } else if (product) {
        row.appendChild(social());
        row.appendChild(el("a", { class: "signin", href: SIGN_IN }, "Sign In"));
        row.appendChild(el("a", { class: "cta btn secondary", href: SUBSCRIBE }, "Subscribe"));
        row.appendChild(el("a", { class: "join btn primary", href: JOIN }, "Join Org"));
      } else {
        var nav = el("nav", { "aria-label": "Sternbild" });
        LINKS.forEach(function (item) {
          var a = el("a", { href: item.href }, item.text);
          if (item.href === here()) a.setAttribute("aria-current", "page");
          nav.appendChild(a);
        });
        nav.appendChild(disabled("Newsletter", "off"));
        nav.appendChild(social());
        nav.appendChild(el("a", { class: "signin", href: SIGN_IN }, "Sign In"));
        nav.appendChild(el("a", { class: "cta btn secondary", href: SUBSCRIBE }, "Subscribe"));
        nav.appendChild(el("a", { class: "join btn primary", href: JOIN }, "Join Org"));
        row.appendChild(nav);
      }

      var header = el("header");
      header.appendChild(row);
      root.append(style, header);
    }
  }

  if (!customElements.get("sternbild-bar")) customElements.define("sternbild-bar", SternbildBar);

  // On Material for MkDocs sites (which already load this script and sternbild-docs.css), replace Material's footer
  // metadata strip with the shared <sternbild-footer> element.
  var DOCS_PRODUCT_RE = /(atlas|alidade|astrolabe|compass|caliper)-icon-minerals/i;
  var DOCS_PRODUCTS = { atlas: 1, alidade: 1, astrolabe: 1, compass: 1, caliper: 1 };

  function mountDocsFooter() {
    var mdFooter = document.querySelector("footer.md-footer");
    if (!mdFooter || mdFooter.querySelector("sternbild-footer")) return;

    if (!customElements.get("sternbild-footer") && !document.querySelector("script[data-sternbild-footer]")) {
      if (document.head) {
        document.head.appendChild(
          el("script", { src: ORG + "/shared/sternbild-footer.js", "data-sternbild-footer": "" })
        );
      }
    }

    var logoLink = document.querySelector(".md-header__button.md-logo");
    var logoImg = document.querySelector(".md-header__button.md-logo img");
    var topic = document.querySelector(".md-header__topic");
    var topicText = topic ? (topic.textContent || "").trim() : "";

    var product = "";
    var logoSrc = logoImg ? (logoImg.getAttribute("src") || logoImg.src || "") : "";
    var match = logoSrc.match(DOCS_PRODUCT_RE);
    var iconLinks = document.querySelectorAll('link[rel="icon"]');
    for (var i = 0; !match && i < iconLinks.length; i++) {
      var iconHref = iconLinks[i].getAttribute("href") || iconLinks[i].href || "";
      match = iconHref.match(DOCS_PRODUCT_RE);
    }
    if (match) {
      product = match[1].toLowerCase();
    } else if (topicText) {
      var candidate = topicText.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(DOCS_PRODUCTS, candidate)) product = candidate;
    }

    var titleLink = document.querySelector(".md-header__topic a.sb-title-link");
    var titleHref = titleLink ? (titleLink.getAttribute("href") || "").trim() : "";
    var logoHref = logoLink ? (logoLink.getAttribute("href") || "").trim() : "";
    var home;
    if (titleHref) {
      home = titleHref;
    } else if (product && new RegExp("^/" + product + "/docs(?:/|$)", "i").test(location.pathname)) {
      home = location.origin + "/" + product + "/";
    } else if (logoHref) {
      home = logoHref;
    } else {
      home = "./";
    }

    var foot = document.createElement("sternbild-footer");
    foot.setAttribute("data-home", home);
    if (product) {
      foot.setAttribute("data-product", product);
    } else {
      foot.setAttribute("data-name", topicText);
      var customIcon = logoSrc.trim();
      if (customIcon) foot.setAttribute("data-icon", customIcon);
    }
    if (product === "caliper") {
      foot.setAttribute("data-license", "Apache 2.0");
      foot.setAttribute("data-license-href", "https://github.com/AhmedKhan-GH/caliper/blob/main/LICENSE");
      foot.style.setProperty("--sb-footer-rule", "rgba(86, 198, 189, 0.20)");
    }

    var meta = mdFooter.querySelector(".md-footer-meta");
    if (meta) meta.remove();
    mdFooter.appendChild(foot);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountDocsFooter, { once: true });
  } else {
    mountDocsFooter();
  }
})();

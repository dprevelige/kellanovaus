/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero.js
  function parse(element, { document }) {
    const image = element.querySelector('img.img-cover, img[class*="img-cover"], img');
    const heading = element.querySelector('h1, h2, [class*="heading"]');
    const description = element.querySelector(".half-n-half-content-container p, p.mb-2, p");
    const ctaLinks = Array.from(element.querySelectorAll('a.btn, a.cta, a[class*="button"], a[class*="cta"]'));
    const cells = [];
    if (image) {
      cells.push([image]);
    }
    if (heading) {
      cells.push([heading]);
    }
    if (description) {
      cells.push([description]);
    }
    if (ctaLinks.length > 0) {
      cells.push(ctaLinks);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-brand-logos.js
  function parse2(element, { document }) {
    const heading = element.querySelector("h2, h1, h3");
    const brandsContainer = element.querySelector("div.brands, .brands");
    const brandImages = brandsContainer ? Array.from(brandsContainer.querySelectorAll(":scope > img")) : Array.from(element.querySelectorAll("img:not(a img)"));
    const ctaLink = element.querySelector("a.cta-button, a.cta, a.button");
    const cells = [];
    if (heading) {
      cells.push([heading]);
    }
    for (const img of brandImages) {
      cells.push([img]);
    }
    if (ctaLink) {
      cells.push([ctaLink]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-brand-logos", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-reversed.js
  function parse3(element, { document }) {
    const image = element.querySelector('img.img-cover, img.no-img-cover-sm, img[class*="img-cover"], img');
    const heading = element.querySelector('h2, h1, h3, [class*="white"]:is(h1, h2, h3, h4)');
    const ctaLink = element.querySelector('a.btn, a.btn-white, a[class*="btn"]');
    const cells = [];
    if (image) {
      cells.push([image]);
    }
    if (heading) {
      cells.push([heading]);
    }
    if (ctaLink) {
      cells.push([ctaLink]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-reversed", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-tiles.js
  function parse4(element, { document }) {
    const tiles = element.querySelectorAll(':scope > div[class*="col-"]');
    const cells = [];
    tiles.forEach((tile) => {
      const imgAnchor = tile.querySelector(":scope > a > img, :scope a img");
      const img = imgAnchor || tile.querySelector("img");
      const heading = tile.querySelector('h3, h2, h4, [class*="copy"]');
      const headingLink = heading ? heading.querySelector("a") : null;
      const imageAnchor = tile.querySelector(":scope > a[href], a[href]");
      const linkEl = headingLink || imageAnchor;
      if (img) {
        cells.push([img.cloneNode(true)]);
      }
      if (heading) {
        const h3 = document.createElement("h3");
        h3.textContent = heading.textContent.trim();
        cells.push([h3]);
      }
      if (linkEl) {
        const link = document.createElement("a");
        link.href = linkEl.href || linkEl.getAttribute("href");
        link.textContent = heading ? heading.textContent.trim() : linkEl.textContent.trim() || "Learn more";
        cells.push([link]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-tiles", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/kellanovaus-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [
        "header.kellanova-custom-header",
        "footer",
        "noscript",
        "link"
      ]);
    }
  }

  // tools/importer/transformers/kellanovaus-sections.js
  var H2 = { before: "beforeTransform", after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const { template } = payload;
      if (!template || !template.sections || template.sections.length < 2) return;
      const { document } = element.ownerDocument ? { document: element.ownerDocument } : { document };
      const sections = template.sections;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) continue;
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(metaBlock);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero": parse,
    "cards-brand-logos": parse2,
    "hero-reversed": parse3,
    "cards-tiles": parse4
  };
  var transformers = [
    transform,
    transform2
  ];
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Kellanova US homepage with hero, brand showcase, and corporate content",
    urls: [
      "https://www.kellanovaus.com/us/en/home.html"
    ],
    blocks: [
      {
        name: "hero",
        instances: ["main .markuptext:nth-child(1) .container-fluid > .row"]
      },
      {
        name: "cards-brand-logos",
        instances: ["main .markuptext:nth-child(2) .container-fluid"]
      },
      {
        name: "hero-reversed",
        instances: ["main .markuptext:nth-child(3) .container-fluid > .row"]
      },
      {
        name: "cards-tiles",
        instances: ["main .markuptext:nth-child(4) .container-fluid > .row.three-tiles"]
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero Section",
        selector: "main .markuptext:nth-child(1)",
        style: null,
        blocks: ["hero"],
        defaultContent: []
      },
      {
        id: "section-2-brands",
        name: "Brands Showcase Section",
        selector: "main .markuptext:nth-child(2)",
        style: "purple",
        blocks: ["cards-brand-logos"],
        defaultContent: []
      },
      {
        id: "section-3-coupons",
        name: "Coupons CTA Section",
        selector: "main .markuptext:nth-child(3)",
        style: "royal-blue",
        blocks: ["hero-reversed"],
        defaultContent: []
      },
      {
        id: "section-4-tiles",
        name: "Three Tiles Section",
        selector: "main .markuptext:nth-child(4)",
        style: null,
        blocks: ["cards-tiles"],
        defaultContent: []
      }
    ]
  };
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();

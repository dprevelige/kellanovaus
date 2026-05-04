/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroParser from './parsers/hero.js';
import cardsBrandLogosParser from './parsers/cards-brand-logos.js';
import heroReversedParser from './parsers/hero-reversed.js';
import cardsTilesParser from './parsers/cards-tiles.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/kellanovaus-cleanup.js';
import sectionsTransformer from './transformers/kellanovaus-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero': heroParser,
  'cards-brand-logos': cardsBrandLogosParser,
  'hero-reversed': heroReversedParser,
  'cards-tiles': cardsTilesParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  sectionsTransformer,
];

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Kellanova US homepage with hero, brand showcase, and corporate content',
  urls: [
    'https://www.kellanovaus.com/us/en/home.html'
  ],
  blocks: [
    {
      name: 'hero',
      instances: ['main .markuptext:nth-child(1) .container-fluid > .row']
    },
    {
      name: 'cards-brand-logos',
      instances: ['main .markuptext:nth-child(2) .container-fluid']
    },
    {
      name: 'hero-reversed',
      instances: ['main .markuptext:nth-child(3) .container-fluid > .row']
    },
    {
      name: 'cards-tiles',
      instances: ['main .markuptext:nth-child(4) .container-fluid > .row.three-tiles']
    }
  ],
  sections: [
    {
      id: 'section-1-hero',
      name: 'Hero Section',
      selector: 'main .markuptext:nth-child(1)',
      style: null,
      blocks: ['hero'],
      defaultContent: []
    },
    {
      id: 'section-2-brands',
      name: 'Brands Showcase Section',
      selector: 'main .markuptext:nth-child(2)',
      style: 'purple',
      blocks: ['cards-brand-logos'],
      defaultContent: []
    },
    {
      id: 'section-3-coupons',
      name: 'Coupons CTA Section',
      selector: 'main .markuptext:nth-child(3)',
      style: 'royal-blue',
      blocks: ['hero-reversed'],
      defaultContent: []
    },
    {
      id: 'section-4-tiles',
      name: 'Three Tiles Section',
      selector: 'main .markuptext:nth-child(4)',
      style: null,
      blocks: ['cards-tiles'],
      defaultContent: []
    }
  ]
};

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach(blockDef => {
    blockDef.instances.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach(element => {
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

export default {
  transform: (payload) => {
    const { document, url, html, params } = payload;

    const main = document.body;

    // 1. Execute beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach(block => {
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

    // 4. Execute afterTransform transformers (final cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '')
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map(b => b.name),
      }
    }];
  }
};

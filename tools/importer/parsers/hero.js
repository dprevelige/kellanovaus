/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero variant.
 * Base block: hero
 * Source: https://www.kellanovaus.com/us/en/home.html
 * Selector: main .markuptext:nth-child(1) .container-fluid > .row
 * Generated: 2026-05-04
 *
 * Source structure:
 *   .row > .col (heading h1 + description p) + .col (img)
 *
 * Target table (from block library):
 *   Row 1: image
 *   Row 2: heading (h1)
 *   Row 3: description text
 *   Row 4: CTA link (optional - not present in source)
 */
export default function parse(element, { document }) {
  // Extract image - validated: <img class="img-cover no-img-cover-sm pt-2">
  const image = element.querySelector('img.img-cover, img[class*="img-cover"], img');

  // Extract heading - validated: <h1 class="line-height-1em mb-4">
  const heading = element.querySelector('h1, h2, [class*="heading"]');

  // Extract description - validated: <p class="mb-2 mb-md-4">
  // Use the paragraph inside the content container, avoid selecting stray p elements
  const description = element.querySelector('.half-n-half-content-container p, p.mb-2, p');

  // Extract CTA links (optional - not present in current source but supported by block)
  const ctaLinks = Array.from(element.querySelectorAll('a.btn, a.cta, a[class*="button"], a[class*="cta"]'));

  // Build cells array matching block library example structure:
  // Row 1: image (optional)
  // Row 2: heading
  // Row 3: description
  // Row 4: CTA link(s) (optional)
  const cells = [];

  // Row 1: Image
  if (image) {
    cells.push([image]);
  }

  // Row 2: Heading
  if (heading) {
    cells.push([heading]);
  }

  // Row 3: Description
  if (description) {
    cells.push([description]);
  }

  // Row 4: CTA links (optional - only add if present)
  if (ctaLinks.length > 0) {
    cells.push(ctaLinks);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero', cells });
  element.replaceWith(block);
}

/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-reversed
 * Base block: hero
 * Source: https://www.kellanovaus.com/us/en/home.html
 * Selector: main .markuptext:nth-child(3) .container-fluid > .row
 * Layout: Image on left, heading + CTA on right (reversed hero)
 * Generated: 2026-05-04
 */
export default function parse(element, { document }) {
  // Extract image - source uses img.img-cover inside first column
  const image = element.querySelector('img.img-cover, img.no-img-cover-sm, img[class*="img-cover"], img');

  // Extract heading - source uses h2 with class "h3 white"
  const heading = element.querySelector('h2, h1, h3, [class*="white"]:is(h1, h2, h3, h4)');

  // Extract CTA link - source uses a.btn.btn-white
  const ctaLink = element.querySelector('a.btn, a.btn-white, a[class*="btn"]');

  // Build cells array matching library example structure:
  // Row 1: image
  // Row 2: heading
  // Row 3: CTA button
  const cells = [];

  // Row 1: Image (optional - only add if present)
  if (image) {
    cells.push([image]);
  }

  // Row 2: Heading
  if (heading) {
    cells.push([heading]);
  }

  // Row 3: CTA link
  if (ctaLink) {
    cells.push([ctaLink]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-reversed', cells });
  element.replaceWith(block);
}

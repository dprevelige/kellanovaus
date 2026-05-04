/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-tiles
 * Base block: cards
 * Source: https://www.kellanovaus.com/us/en/home.html
 * Selector: main .markuptext:nth-child(4) .container-fluid > .row.three-tiles
 * Generated: 2026-05-04
 *
 * Source structure: div.row.three-tiles containing tile children (div.col-*)
 * Each tile has an h3 heading and an anchor-wrapped image.
 * Library example defines per-card rows: image, heading (h3), link.
 */
export default function parse(element, { document }) {
  // Each tile is a direct child div with col-* classes
  const tiles = element.querySelectorAll(':scope > div[class*="col-"]');

  const cells = [];

  tiles.forEach((tile) => {
    // Extract image: anchor-wrapped img inside the tile
    const imgAnchor = tile.querySelector(':scope > a > img, :scope a img');
    const img = imgAnchor || tile.querySelector('img');

    // Extract heading: h3 element (may or may not contain a link)
    const heading = tile.querySelector('h3, h2, h4, [class*="copy"]');

    // Extract link: prefer link inside heading, fallback to image parent anchor
    const headingLink = heading ? heading.querySelector('a') : null;
    const imageAnchor = tile.querySelector(':scope > a[href], a[href]');
    const linkEl = headingLink || imageAnchor;

    // Row 1: Image
    if (img) {
      cells.push([img.cloneNode(true)]);
    }

    // Row 2: Heading as h3
    if (heading) {
      // Create a clean h3 with just the text content to avoid nested links
      const h3 = document.createElement('h3');
      h3.textContent = heading.textContent.trim();
      cells.push([h3]);
    }

    // Row 3: Link
    if (linkEl) {
      const link = document.createElement('a');
      link.href = linkEl.href || linkEl.getAttribute('href');
      link.textContent = heading ? heading.textContent.trim() : linkEl.textContent.trim() || 'Learn more';
      cells.push([link]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-tiles', cells });
  element.replaceWith(block);
}

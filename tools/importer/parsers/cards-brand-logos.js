/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-brand-logos
 * Base block: cards
 * Source: https://www.kellanovaus.com/us/en/home.html
 * Selector: main .markuptext:nth-child(2) .container-fluid
 * Generated: 2026-05-04
 *
 * Extracts brand logo images into a Cards block with one logo per row.
 * Includes optional heading row and optional CTA link row.
 */
export default function parse(element, { document }) {
  // Extract heading (h2 in source, fallback to h1/h3)
  const heading = element.querySelector('h2, h1, h3');

  // Extract brand logo images from div.brands container
  const brandsContainer = element.querySelector('div.brands, .brands');
  const brandImages = brandsContainer
    ? Array.from(brandsContainer.querySelectorAll(':scope > img'))
    : Array.from(element.querySelectorAll('img:not(a img)'));

  // Extract CTA link (a.cta-button in source, fallback to generic a with href)
  const ctaLink = element.querySelector('a.cta-button, a.cta, a.button');

  // Build cells array: each row is a single-cell array matching the library example
  const cells = [];

  // Optional heading row
  if (heading) {
    cells.push([heading]);
  }

  // One row per brand logo image (matches library example structure)
  for (const img of brandImages) {
    cells.push([img]);
  }

  // Optional CTA link row
  if (ctaLink) {
    cells.push([ctaLink]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-brand-logos', cells });
  element.replaceWith(block);
}

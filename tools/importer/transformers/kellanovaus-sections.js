/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: kellanovaus sections.
 * Inserts section breaks (<hr>) and Section Metadata blocks based on template sections.
 * Selectors from captured DOM (migration-work/cleaned.html):
 *   - main .markuptext:nth-child(1) -> Hero Section (no style)
 *   - main .markuptext:nth-child(2) -> Brands Showcase Section (style: purple)
 *   - main .markuptext:nth-child(3) -> Coupons CTA Section (style: royal-blue)
 *   - main .markuptext:nth-child(4) -> Three Tiles Section (no style)
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.after) {
    const { template } = payload;
    if (!template || !template.sections || template.sections.length < 2) return;

    const { document } = element.ownerDocument ? { document: element.ownerDocument } : { document };
    const sections = template.sections;

    // Process in reverse order to preserve DOM positions
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionEl = element.querySelector(section.selector);
      if (!sectionEl) continue;

      // Add Section Metadata block after the section element if it has a style
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(metaBlock);
      }

      // Add <hr> before every section except the first, when there is content before it
      if (i > 0) {
        const hr = document.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}

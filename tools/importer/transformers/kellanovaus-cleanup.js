/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: kellanovaus cleanup.
 * Removes non-authorable site-wide elements (header, footer).
 * Selectors from captured DOM (migration-work/cleaned.html).
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // No cookie banners, overlays, or modals found in captured DOM.
    // No blocking elements that affect block parsing.
  }
  if (hookName === H.after) {
    // Remove non-authorable content found in captured DOM:
    // - header.kellanova-custom-header: site header with global nav, logo, and nav-list
    // - footer: site footer with link columns, copyright, and footer logo
    // - noscript: any noscript fallback elements
    // - link: stylesheet link elements
    WebImporter.DOMUtils.remove(element, [
      'header.kellanova-custom-header',
      'footer',
      'noscript',
      'link',
    ]);
  }
}

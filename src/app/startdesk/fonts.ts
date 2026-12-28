const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500&display=swap';

/** Adds the StartDesk pages' fonts, once. */
export function loadFonts(doc: Document): void {
  if (doc.querySelector(`link[href="${FONTS_HREF}"]`)) return;
  const link = doc.createElement('link');
  link.rel = 'stylesheet';
  link.href = FONTS_HREF;
  doc.head.appendChild(link);
}

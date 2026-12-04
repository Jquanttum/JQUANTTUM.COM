import data from './links.json';

// Make editor typos harmless: add https:// or mailto: when missing, and hide empty entries.
function normalise(label: string, href: string): string {
  const h = href.trim();
  if (!h) return '';
  if (/^(https?:|mailto:|tel:)/i.test(h)) return h;
  if (label.toLowerCase() === 'email' || /^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(h)) return `mailto:${h}`;
  return `https://${h.replace(/^\/+/, '')}`;
}

export const socialLinks = data.links
  .map((l) => ({ label: l.label, href: normalise(l.label, l.href) }))
  .filter((l) => l.href !== '');

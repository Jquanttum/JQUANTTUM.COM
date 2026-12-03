import data from './links.json';
// Entries with an empty href are hidden until you fill them in (edit at /admin).
export const socialLinks = data.links.filter((l) => l.href.trim() !== '');

// Controlled maturity labels. Choose by evidence, never by hope.
export const statusLabel = (s: string): string =>
  s === 'unverified' ? 'Status to be verified' : s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');

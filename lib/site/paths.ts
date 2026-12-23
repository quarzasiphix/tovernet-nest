// Moved routes (decision D7, 2026-12-23). Use for internal links so they never hop through a 301.
const MOVED_PL: Record<string, string> = {
  '/projekty/ksiegai': '/produkty/ksiegai/',
  '/projekty/dalvo': '/produkty/dalvo/',
};

/** `/${locale}${path}`, with moved Polish routes resolved to their new address. */
export function localePath(locale: string, path: string): string {
  const bare = path.replace(/\/$/, '');
  if (locale === 'pl' && MOVED_PL[bare]) return `/pl${MOVED_PL[bare]}`;
  return `/${locale}${path}`;
}

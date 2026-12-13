// Each canonical HTML URL belongs to exactly one child sitemap.
import type { MetadataRoute } from 'next';
import { generateSitemapEntries } from './sitemap-entries';
import { SITE_URL } from './seo';
import { auditGuides, PROVIDER_AUDIT_MAIN_PATH, PROVIDER_AUDIT_HUB_PATH } from './provider-audit';
const ORIGIN = SITE_URL;
const entries = generateSitemapEntries;
export const GROUPS = ["strony","branze","projekty","poradnik","audyt","narzedzia"] as const;
export type Group = typeof GROUPS[number];
const under = (p: string, root: string) => p === root || p.startsWith(root + '/');
const auditPaths = new Set([
  ...auditGuides.map(g => '/' + g.locale + '/' + g.slug),
  ...(['pl','en'] as const).flatMap(l => ['/' + l + PROVIDER_AUDIT_MAIN_PATH[l], '/' + l + PROVIDER_AUDIT_HUB_PATH[l]]),
].map(p => p.replace(/\/$/, '')));
export function groupFor(path: string): Group {
  const p = path.replace(/\/$/, '') || '/';
  const local = p.replace(/^\/(pl|en|nl)(?=\/|$)/, '') || '/';
  if (auditPaths.has(p)) return 'audyt';
  if (under(local, '/projekty')) return 'projekty';
  if (under(local, '/poradnik')) return 'poradnik';
  if (['/darmowy-generator-faktur','/free-invoice-generator'].includes(local)) return 'narzedzia';
  if (local.startsWith('/strony-dla-') || ['/websites-for-companies','/hodowcy','/zwiazki-kynologiczne','/kennel-club-software','/association-management-software','/system-dla-zakladow-pogrzebowych','/funeral-home-software','/stamboek-software','/websites-voor-fokkers'].includes(local)) return 'branze';
  return 'strony';
}

const NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n';
const esc = (v: string) => v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const tag = (name: string, v: string) => '<' + name + '>' + esc(v) + '</' + name + '>';
function check(body: string, count: number) {
  if (count > 50000 || new TextEncoder().encode(body).length > 50 * 1024 * 1024) throw Error('Sitemap limit exceeded');
  return body;
}
export function partitionSitemaps() {
  const result = new Map<Group, MetadataRoute.Sitemap>(GROUPS.map(g => [g, []]));
  const seen = new Set<string>();
  for (const entry of entries()) {
    const url = new URL(entry.url);
    if (url.origin !== ORIGIN || url.search || url.hash) throw Error('Invalid canonical sitemap URL: ' + entry.url);
    const key = url.origin + (url.pathname.replace(/\/$/, '') || '/');
    if (seen.has(key)) continue;
    seen.add(key);
    result.get(groupFor(url.pathname))!.push(entry);
  }
  return result;
}
export function childSitemap(group: Group): string {
  const list = partitionSitemaps().get(group)!;
  const rows = list.map(e => {
    const modified = e.lastModified instanceof Date ? e.lastModified.toISOString() : e.lastModified;
    const alts = Object.entries(e.alternates?.languages ?? {}).flatMap(([lang, href]) => href ? ['<xhtml:link rel="alternate" hreflang="' + esc(lang) + '" href="' + esc(String(href)) + '" />'] : []);
    return '<url>' + tag('loc', e.url) + (modified ? tag('lastmod', modified) : '') + (e.changeFrequency ? tag('changefreq', e.changeFrequency) : '') + (e.priority != null ? tag('priority', String(e.priority)) : '') + alts.join('') + '</url>';
  });
  return check(HEAD + '<urlset xmlns="' + NS + '" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + rows.join('\n') + '\n</urlset>\n', rows.length);
}
export function masterSitemap(): string {
  const nonempty = Array.from(partitionSitemaps().entries()).filter(([, list]) => list.length > 0).map(([group]) => group);
  const rows = nonempty.map(group => '<sitemap>' + tag('loc', ORIGIN + '/sitemap-' + group + '.xml') + '</sitemap>');
  return check(HEAD + '<sitemapindex xmlns="' + NS + '">\n' + rows.join('\n') + '\n</sitemapindex>\n', rows.length);
}
export const xmlResponse = (body: string) => new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });

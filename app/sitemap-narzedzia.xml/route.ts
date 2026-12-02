import { childSitemap, xmlResponse } from '@/lib/sitemap-groups';
export const dynamic = 'force-static';
export function GET() { return xmlResponse(childSitemap('narzedzia')); }

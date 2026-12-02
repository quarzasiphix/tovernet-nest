import { masterSitemap, xmlResponse } from '@/lib/sitemap-groups';
export const dynamic = 'force-static';
export function GET() { return xmlResponse(masterSitemap()); }

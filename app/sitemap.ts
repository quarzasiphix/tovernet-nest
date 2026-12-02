import type { MetadataRoute } from 'next';
import { generateSitemapEntries } from '@/lib/sitemap-entries';
export const dynamic = 'force-static';
// Keep the original aggregate URL for legacy Search Console submissions.
export default function sitemap(): MetadataRoute.Sitemap { return generateSitemapEntries(); }

// Helpers for redesigned pages that exist in Polish only (EN counterparts are a later TODO).
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

/** Static params for a page under app/[locale]/ that only exists in Polish. */
export const plOnlyParams = () => [{ locale: 'pl' }];

export function plMetadata(path: string, title: string, description: string, extra: { keywords?: string[]; ogImage?: string; otherLocalePath?: string } = {}): Metadata {
  return buildMetadata({ locale: 'pl', path, title, description, keywords: extra.keywords, ogImage: extra.ogImage, otherLocalePath: extra.otherLocalePath, singleLocale: !extra.otherLocalePath });
}

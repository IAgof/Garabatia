import type { MetadataRoute } from 'next';
import { kingdoms } from '@/content/kingdoms';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/juego/', '/privacidad/', ...kingdoms.map((k) => `/reinos/${k.slug}/`)];
  return paths.map((p) => ({ url: new URL(p, site.url).toString() }));
}

import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { CLASS_META } from '@/lib/site';
import { GUIDES, MECHANICS, SHIPS } from '@/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const allDates = [
    ...SHIPS.map((s) => s.meta.lastVerifiedAt),
    ...GUIDES.map((g) => g.meta.lastVerifiedAt),
    ...MECHANICS.map((m) => m.meta.lastVerifiedAt),
  ].filter(Boolean).sort();
  const now = new Date(allDates[allDates.length - 1] ?? '2026-12-26');
  const staticPaths = [
    '',
    '/ships/',
    '/blueprints/',
    '/modules/',
    '/fleet/',
    '/mechanics/',
    '/guides/',
    '/factions/',
    '/updates/',
    '/tools/builder/',
    '/tools/compare/',
    '/tools/tp-calc/',
    '/tools/counters/',
    '/checklist/',
    '/glossary/',
    '/disclaimer/',
  ];

  const entries: MetadataRoute.Sitemap = [
    ...staticPaths.map((p) => ({
      url: `${SITE_URL}${p || '/'}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: p === '' ? 1.0 : p.startsWith('/tools/') ? 0.9 : 0.8,
    })),
    ...Object.values(CLASS_META).map((c) => ({
      url: `${SITE_URL}/ships/class/${c.slug}/`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...SHIPS.map((s) => ({
      url: `${SITE_URL}/ships/${s.slug}/`,
      lastModified: new Date(s.meta.lastVerifiedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}/`,
      lastModified: new Date(g.meta.lastVerifiedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...MECHANICS.map((m) => ({
      url: `${SITE_URL}/mechanics/${m.slug}/`,
      lastModified: new Date(m.meta.lastVerifiedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];

  return entries;
}

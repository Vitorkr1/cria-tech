import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://criatech.online';
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/documentacao/`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/criaos/`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}

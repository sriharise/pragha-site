import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.pragha.in',
    },
    {
      url: 'https://www.pragha.in/terms',
    },
    {
      url: 'https://www.pragha.in/privacy',
    },
    {
      url: 'https://www.pragha.in/shipping',
    },
  ];
}

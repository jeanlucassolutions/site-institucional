import type { MetadataRoute } from 'next'

const siteUrl = 'https://www.jeanlucaseletricista.com.br'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}

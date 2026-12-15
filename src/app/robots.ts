import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Internal tools, API endpoints and post-payment pages have no search value.
      disallow: ['/admin/', '/api/', '/success'],
    },
    sitemap: 'https://www.blvck-sheep.com/sitemap.xml',
  }
}

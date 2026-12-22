import type { MetadataRoute } from 'next'

const host = 'https://bharat.giopaints.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '', priority: 1, frequency: 'weekly' as const },
    { path: '/about', priority: 0.8, frequency: 'monthly' as const },
    { path: '/quote', priority: 0.9, frequency: 'monthly' as const },
    { path: '/chatbot', priority: 0.7, frequency: 'monthly' as const },
    { path: '/privacy', priority: 0.2, frequency: 'yearly' as const },
    { path: '/terms', priority: 0.2, frequency: 'yearly' as const },
    { path: '/privacy/whatsapp-pdf-pilot', priority: 0.1, frequency: 'yearly' as const },
  ]
  return routes.map((route) => ({
    url: host + route.path,
    changeFrequency: route.frequency,
    priority: route.priority,
  }))
}

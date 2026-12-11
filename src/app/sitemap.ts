import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tezpajoh.ir';
  
  // Static routes
  const routes = [
    '',
    '/about',
    '/contact',
    '/masters-thesis',
    '/phd-thesis',
    '/services',
    '/services/proposal',
    '/services/thesis-chapters',
    '/services/topic-selection',
    '/services/training-consulting',
    '/services/management-thesis',
    '/services/accounting-thesis',
    '/services/economics-thesis',
    '/services/electrical-engineering-thesis',
    '/services/industrial-engineering-thesis',
    '/services/civil-engineering-thesis',
    '/services/law-thesis',
    '/services/article-writing-acceptance',
    '/services/international-university-thesis',
    '/services/architecture-thesis',
    '/services/psychology-thesis',
    '/services/sociology-thesis',
    '/services/computer-engineering-ai-thesis',
    '/services/art-research-thesis',
    '/services/geography-urban-planning-thesis',
    '/services/persian-literature-thesis',
    '/blog',
    '/blog/professional-thesis-1405',
    '/blog/ai-thesis-methods',
    '/blog/ai-phd-thesis-methods',
    '/blog/ai-phd-thesis',
    '/blog/best-phd-thesis-institute',
    '/blog/phd-proposal-guide',
    '/blog/innovative-thesis-topic-selection-2027',
    '/blog/thesis-topic-selection-2027'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/services') || route.startsWith('/masters-thesis') || route.startsWith('/phd-thesis') ? 0.8 : 0.6,
  }));
}

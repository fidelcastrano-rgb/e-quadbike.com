import { MetadataRoute } from 'next';

const CATEGORIES = ['adult', 'kids', 'off-road', 'cargo-ebike'];
const POSTS = [
  'complete-guide-electric-quad-bikes-uk',
  'electric-vs-petrol-quad-bikes'
];
const PRODUCTS = [
  'happyrun-electric-dirt-bike-g300-pro',
  'happyrun-f18-electric-dirt-bike-with-mid-drive-for-teens-adults',
  'happyrun-f18-2-electric-dirt-bike',
  'happyrun-4500w-electric-dirt-bike-g18-pro',
  'happyrun-electric-dirt-bike-g300-se',
  'g300se-ultra-electric-dirt-bike',
  'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-19-16',
  'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-17-14',
  'neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-p598671887',
  'junior-adult-brz-racing-pro-125cc-manual-dirt-bike-17-14-big-wheel-p462759872',
  'junior-adult-brz-racing-pro-140cc-manual-dirt-bike-17-14-big-wheel-p394616766',
  'brz-adult-racing-pro-250cc-19-16-big-wheel-dirt-bike-p691368254',
  'brz-125cc-racing-team-manual-pit-bike-14-12-p506960978',
  'junior-adult-brz-racing-pro-160cc-manual-dirt-bike-17-14-big-wheel-p690264002',
  'brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-p677985061',
  'happyrun-g70-pro-dual-motor-dual-battery-electric-cargo-bike',
  'happyrun-g70-dual-battery-fast-electric-cargo-bike',
  'combo-sale-happyrun-tank-g70-pro',
  'happyrun-g60-pro-moped-style-offroad-electric-bike-fat-tire',
  'happyrun-electric-dirt-bike-g300-pro-v2',
  'happyrun-f18-2-electric-dirt-bike-v2',
  'happyrun-4500w-electric-dirt-bike-g18-pro-v2',
  'happyrun-electric-dirt-bike-g300-se-v2'
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.e-quadbike.co.uk';
  const currentDate = new Date();

  const staticRoutes = [
    '',
    '/shop',
    '/about',
    '/contact',
    '/blog',
    '/faq',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));
  
  const categoryRoutes = CATEGORIES.map((slug) => ({
    url: `${baseUrl}/categories/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
  
  const blogRoutes = POSTS.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  
  const productRoutes = PRODUCTS.map((slug) => ({
    url: `${baseUrl}/shop/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...blogRoutes, ...productRoutes];
}

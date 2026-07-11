import { Metadata } from 'next';
import { ProductCard } from '@/components/ui/ProductCard';
import { notFound } from 'next/navigation';
import Link from 'next/link';

const CATEGORY_MAP = {
  'adult': { title: 'Adult Electric Quad Bikes', description: 'Powerful electric ATVs for adults.' },
  'kids': { title: 'Kids Electric Quad Bikes', description: 'Safe and fun electric quad bikes for children.' },
  'off-road': { title: 'Off-Road Electric ATVs', description: 'Conquer any terrain with these electric off-road ATVs.' },
  'cargo-ebike': { title: 'Cargo Electric Bikes', description: 'Premium, heavy-duty cargo electric bikes designed for high-capacity hauling and long-range utility.' },
};

const PRODUCTS = [
  {
    id: '7',
    title: 'HappyRun G300 Pro Electric Dirt Bike',
    slug: 'happyrun-electric-dirt-bike-g300-pro-v2',
    price: 1479,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black.jpg?v=1783506718',
    isNew: true,
  },
  {
    id: '8',
    title: 'HappyRun F18 Mid-Drive Electric Dirt Bike',
    slug: 'happyrun-f18-electric-dirt-bike-with-mid-drive-for-teens-adults',
    price: 935,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153',
  },
  {
    id: '9',
    title: 'HappyRun F18 2.0 Electric Dirt Bike',
    slug: 'happyrun-f18-2-electric-dirt-bike-v2',
    price: 935,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153',
  },
  {
    id: '10',
    title: 'HappyRun G18 Pro 4500W Electric Dirt Bike',
    slug: 'happyrun-4500w-electric-dirt-bike-g18-pro-v2',
    price: 925,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G18Pro.jpg?v=1783505569',
  },
  {
    id: '11',
    title: 'HappyRun G300 SE Electric Mini Dirt Bike',
    slug: 'happyrun-electric-dirt-bike-g300-se-v2',
    price: 619,
    category: 'Kids / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE.jpg?v=1775038648',
    isNew: true,
  },
  {
    id: '12',
    title: 'HappyRun G300 SE Ultra Electric Dirt Bike',
    slug: 'g300se-ultra-electric-dirt-bike',
    price: 1249,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE-Ultra-electric-bike.jpg?v=1775038271',
  },
  {
    id: '13',
    title: 'BRZ Neon Thunder Pro 72v 5000w Electric Dirt Bike 19/16"',
    slug: 'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-19-16',
    price: 1999,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-8346987.jpg?v=1753820233',
    isNew: true,
  },
  {
    id: '14',
    title: 'BRZ Neon Thunder Pro 72v 5000w Electric Dirt Bike 17/14"',
    slug: 'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-17-14',
    price: 1799,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-8592356.jpg?v=1753820218',
  },
  {
    id: '15',
    title: 'Neon Titan X: The Next-Level Junior 60V 2000W Electric Dirt Bike',
    slug: 'neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-p598671887',
    price: 1199,
    category: 'Kids / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-5974147.jpg?v=1753820230',
    isNew: true,
  },
  {
    id: '16',
    title: 'Junior/Adult BRZ Racing Pro 125cc Manual Dirt Bike 17/14” Big Wheel',
    slug: 'junior-adult-brz-racing-pro-125cc-manual-dirt-bike-17-14-big-wheel-p462759872',
    price: 899,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-1233381.jpg?v=1753820244',
  },
  {
    id: '17',
    title: 'Junior/Adult BRZ Racing Pro 140cc Manual Dirt Bike 17/14" Big Wheel',
    slug: 'junior-adult-brz-racing-pro-140cc-manual-dirt-bike-17-14-big-wheel-p394616766',
    price: 999,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-6484299.png?v=1753820251',
  },
  {
    id: '18',
    title: 'BRZ Adult Racing Pro 250cc 19/16" Big Wheel Dirt Bike',
    slug: 'brz-adult-racing-pro-250cc-19-16-big-wheel-dirt-bike-p691368254',
    price: 1599,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-9890898.png?v=1753820229',
  },
  {
    id: '19',
    title: 'BRZ 125cc Racing Team Manual Pit Bike 14/12"',
    slug: 'brz-125cc-racing-team-manual-pit-bike-14-12-p506960978',
    price: 799,
    category: 'Kids / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-9807952.jpg?v=1753820251',
  },
  {
    id: '20',
    title: 'Junior/Adult BRZ Racing Pro 160cc Manual Dirt Bike 17/14" Big Wheel',
    slug: 'junior-adult-brz-racing-pro-160cc-manual-dirt-bike-17-14-big-wheel-p690264002',
    price: 1099,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-3105711.jpg?v=1753820227',
  },
  {
    id: '21',
    title: 'BRZ Racoon Pro 84v 60ah 12kw Road Legal Electric Dirt Bike',
    slug: 'brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-p677985061',
    price: 4500,
    category: 'Adult / Off-Road / Road Legal',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-6813340.jpg?v=1753820227',
    isNew: true,
  },
  {
    id: '22',
    title: 'HappyRun G70 Pro Dual-Motor Dual-Battery Electric Cargo Bike',
    slug: 'happyrun-g70-pro-dual-motor-dual-battery-electric-cargo-bike',
    price: 1479,
    category: 'Cargo E-bike',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-1.jpg?v=1783506157',
    isNew: true,
  },
  {
    id: '23',
    title: 'HappyRun G70 UL 2849 Certified Dual Battery Fast Electric Cargo Bike',
    slug: 'happyrun-g70-dual-battery-fast-electric-cargo-bike',
    price: 1299,
    category: 'Cargo E-bike',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70-Black.jpg?v=1783506554',
  },
  {
    id: '24',
    title: 'Combo Sale - Happyrun Tank G70 Pro (Pack of 2)',
    slug: 'combo-sale-happyrun-tank-g70-pro',
    price: 2898,
    category: 'Cargo E-bike',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-X2-1.jpg?v=1783505772',
  },
];

export async function generateStaticParams() {
  return Object.keys(CATEGORY_MAP).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const categoryInfo = (CATEGORY_MAP as any)[resolvedParams.slug];
  
  if (!categoryInfo) return { title: 'Category Not Found' };

  return {
    title: `${categoryInfo.title} | e-quadbike.co.uk`,
    description: categoryInfo.description,
    openGraph: {
      title: `${categoryInfo.title} | e-quadbike.co.uk`,
      description: categoryInfo.description,
      url: `https://www.e-quadbike.co.uk/categories/${resolvedParams.slug}`,
    },
    alternates: {
      canonical: `https://www.e-quadbike.co.uk/categories/${resolvedParams.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const categoryInfo = (CATEGORY_MAP as any)[resolvedParams.slug];


  if (!categoryInfo) {
    notFound();
  }

  // Robust category filtering
  const filteredProducts = PRODUCTS.filter(p => {
    const slugKey = resolvedParams.slug.toLowerCase();
    const catLower = p.category.toLowerCase();
    if (slugKey === 'adult') return catLower.includes('adult');
    if (slugKey === 'kids') return catLower.includes('kids');
    if (slugKey === 'off-road') return catLower.includes('off');
    if (slugKey === 'cargo-ebike') return catLower.includes('cargo');
    return false;
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": categoryInfo.title,
    "description": categoryInfo.description,
    "url": `https://e-quadbike.co.uk/categories/${resolvedParams.slug}`,
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen py-16 relative overflow-hidden">
      {/* Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Ambient Gradient */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/15 via-transparent to-transparent pointer-events-none z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <nav className="text-sm mb-10">
          <ol className="flex items-center space-x-2 text-gray-400 font-medium">
            <li>
              <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            </li>
            <li>
              <span className="text-gray-600 font-normal">/</span>
            </li>
            <li>
              <Link href="/shop" className="hover:text-blue-400 transition-colors">Shop</Link>
            </li>
            <li>
              <span className="text-gray-600 font-normal">/</span>
            </li>
            <li className="text-white font-semibold">{categoryInfo.title}</li>
          </ol>
        </nav>

        {/* Category Info Header */}
        <div className="max-w-4xl mb-16">
          <div className="mb-4 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
            Category Collection
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tighter mb-4">
            {categoryInfo.title}
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
            {categoryInfo.description}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 p-12 rounded-2xl text-center backdrop-blur-md max-w-xl mx-auto">
            <p className="text-gray-400 text-lg font-medium mb-4">No models currently listed in this category.</p>
            <Link 
              href="/shop" 
              className="inline-flex px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest rounded-full transition-colors"
            >
              Browse All Models
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

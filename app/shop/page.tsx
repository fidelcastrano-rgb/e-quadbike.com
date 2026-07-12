import { Metadata } from 'next';
import { ProductCard } from '@/components/ui/ProductCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shop Electric Quad Bikes',
  description: 'Browse our full range of premium electric quad bikes for adults and kids. Find the perfect eco-friendly ATV for your needs.',
  openGraph: {
    title: 'Shop Electric Quad Bikes',
    description: 'Browse our full range of premium electric quad bikes for adults and kids. Find the perfect eco-friendly ATV for your needs.',
    url: 'https://www.e-quadbike.co.uk/shop',
  },
  alternates: {
    canonical: 'https://www.e-quadbike.co.uk/shop',
  }
};

// Mock data for products
const PRODUCTS = [
  {
    id: '1',
    title: 'HappyRun G300 Pro Electric Dirt Bike',
    slug: 'happyrun-electric-dirt-bike-g300-pro',
    price: 1479,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black.jpg?v=1783506718',
    isNew: true
  },
  {
    id: '2',
    title: 'HappyRun F18 Mid-Drive Electric Dirt Bike',
    slug: 'happyrun-f18-electric-dirt-bike-with-mid-drive-for-teens-adults',
    price: 935,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153'
  },
  {
    id: '4',
    title: 'HappyRun G18 Pro 4500W Electric Dirt Bike',
    slug: 'happyrun-4500w-electric-dirt-bike-g18-pro',
    price: 925,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G18Pro.jpg?v=1783505569'
  },
  {
    id: '5',
    title: 'HappyRun G300 SE Electric Mini Dirt Bike',
    slug: 'happyrun-electric-dirt-bike-g300-se',
    price: 619,
    category: 'Kids / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE.jpg?v=1775038648',
    isNew: true
  },
  {
    id: '6',
    title: 'HappyRun G300 SE Ultra Electric Dirt Bike',
    slug: 'g300se-ultra-electric-dirt-bike',
    price: 1249,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE-Ultra-electric-bike.jpg?v=1775038271'
  },
  {
    id: '7',
    title: 'BRZ Neon Thunder Pro 72v 5000w Electric Dirt Bike 19/16"',
    slug: 'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-19-16',
    price: 1999,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-8346987.jpg?v=1753820233',
    isNew: true
  },
  {
    id: '8',
    title: 'BRZ Neon Thunder Pro 72v 5000w Electric Dirt Bike 17/14"',
    slug: 'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-17-14',
    price: 1799,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-8592356.jpg?v=1753820218'
  },
  {
    id: '9',
    title: 'Neon Titan X: The Next-Level Junior 60V 2000W Electric Dirt Bike',
    slug: 'neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-p598671887',
    price: 1199,
    category: 'Kids / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-5974147.jpg?v=1753820230',
    isNew: true
  },
  {
    id: '10',
    title: 'Junior/Adult BRZ Racing Pro 125cc Manual Dirt Bike 17/14” Big Wheel',
    slug: 'junior-adult-brz-racing-pro-125cc-manual-dirt-bike-17-14-big-wheel-p462759872',
    price: 899,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-1233381.jpg?v=1753820244'
  },
  {
    id: '11',
    title: 'Junior/Adult BRZ Racing Pro 140cc Manual Dirt Bike 17/14" Big Wheel',
    slug: 'junior-adult-brz-racing-pro-140cc-manual-dirt-bike-17-14-big-wheel-p394616766',
    price: 999,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-6484299.png?v=1753820251'
  },
  {
    id: '12',
    title: 'BRZ Adult Racing Pro 250cc 19/16" Big Wheel Dirt Bike',
    slug: 'brz-adult-racing-pro-250cc-19-16-big-wheel-dirt-bike-p691368254',
    price: 1599,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-9890898.png?v=1753820229'
  },
  {
    id: '13',
    title: 'BRZ 125cc Racing Team Manual Pit Bike 14/12"',
    slug: 'brz-125cc-racing-team-manual-pit-bike-14-12-p506960978',
    price: 799,
    category: 'Kids / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-9807952.jpg?v=1753820251'
  },
  {
    id: '14',
    title: 'Junior/Adult BRZ Racing Pro 160cc Manual Dirt Bike 17/14" Big Wheel',
    slug: 'junior-adult-brz-racing-pro-160cc-manual-dirt-bike-17-14-big-wheel-p690264002',
    price: 1099,
    category: 'Adult / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-3105711.jpg?v=1753820227'
  },
  {
    id: '15',
    title: 'BRZ Racoon Pro 84v 60ah 12kw Road Legal Electric Dirt Bike',
    slug: 'brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-p677985061',
    price: 4500,
    category: 'Adult / Off-Road / Road Legal',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-6813340.jpg?v=1753820227',
    isNew: true
  },
  {
    id: '16',
    title: 'HappyRun G70 Pro Dual-Motor Dual-Battery Electric Cargo Bike',
    slug: 'happyrun-g70-pro-dual-motor-dual-battery-electric-cargo-bike',
    price: 1479,
    category: 'Cargo E-bike',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-1.jpg?v=1783506157',
    isNew: true
  },
  {
    id: '17',
    title: 'HappyRun G70 UL 2849 Certified Dual Battery Fast Electric Cargo Bike',
    slug: 'happyrun-g70-dual-battery-fast-electric-cargo-bike',
    price: 1299,
    category: 'Cargo E-bike',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70-Black.jpg?v=1783506554'
  },
  {
    id: '18',
    title: 'Combo Sale - Happyrun Tank G70 Pro (Pack of 2)',
    slug: 'combo-sale-happyrun-tank-g70-pro',
    price: 2898,
    category: 'Cargo E-bike',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-X2-1.jpg?v=1783505772'
  },
  {
    id: '22',
    title: 'Happyrun Tank G60 Pro Moped Style Offroad Electric Bike',
    slug: 'happyrun-g60-pro-moped-style-offroad-electric-bike-fat-tire',
    price: 999,
    category: 'Off-Road Models',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293'
  },
  {
    id: '24',
    title: '15kw off Road 4X4 Electric ATV',
    slug: '15kw-off-road-4x4-electric-atv',
    price: 5750,
    category: 'Electric ATV',
    image: 'https://image.made-in-china.com/202f0j00wUqBhijzkSpN/15kw-off-Road-4X4-Electric-ATV.jpg',
    isNew: true
  },
  {
    id: '47',
    title: '170 mm 200cc Ykgo Steel Frame 169.5 *114.5 *83.8cm Electric ATV Efi',
    slug: '170-mm-200cc-ykgo-steel-frame-169-5-114-5-83-8cm-electric-atv-efi',
    price: 1280,
    category: 'Electric ATV',
    image: 'https://image.made-in-china.com/202f0j00ZYMeDNnFMKrE/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.jpg',
    isNew: true
  },
  {
    id: '74',
    title: 'Terrax 250 Petrol ATV 250cc 2WD EPA Youth off Road ATV Electric Start Reverse Gear',
    slug: 'terrax-250-petrol-atv-250cc-2wd-epa-youth-off-road-atv-electric-start-reverse-gear',
    price: 1500,
    category: 'Electric ATV',
    image: 'https://image.made-in-china.com/202f0j00CGOMyIoqyFgB/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.jpg',
    isNew: true
  },
  {
    id: '79',
    title: 'Premium Efi 4WD Adults ATV 400cc Farm Work Quad Bike Beast 450L',
    slug: 'premium-efi-4wd-adults-atv-400cc-farm-work-quad-bike-beast-450l',
    price: 3150,
    category: 'Electric ATV',
    image: 'https://image.made-in-china.com/202f0j00zGbBDFLJZvgp/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.jpg',
    isNew: true
  },
  {
    id: '91',
    title: 'Powerful Yk450A',
    slug: 'powerful-yk450a',
    price: 3150,
    category: 'Electric ATV',
    image: 'https://image.made-in-china.com/202f0j00GfhBdVYlOCuQ/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.jpg',
    isNew: true
  }
];

export default function ShopPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Shop Electric Quad Bikes",
    "description": "Browse our full range of premium electric quad bikes.",
    "url": "https://e-quadbike.co.uk/shop",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": PRODUCTS.map((p, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://e-quadbike.co.uk/shop/${p.slug}`
      }))
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen py-16 relative overflow-hidden">
      {/* Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Background Ambience */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/15 via-transparent to-transparent pointer-events-none z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <nav className="text-sm mb-10" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-gray-400 font-medium">
            <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
            <li><span className="text-gray-600">/</span></li>
            <li className="text-white font-semibold" aria-current="page">Shop</li>
          </ol>
        </nav>

        {/* Shop Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
              The Full Fleet
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tighter mb-4">
              All Electric Quad Bikes
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed">
              Browse our complete collection of premium electric ATVs. From heavy-duty utility models to agile off-road explorers, we have the perfect zero-emission ride for you.
            </p>
          </div>
          <div className="mt-4 lg:mt-0 flex-shrink-0">
            {/* Elegant Sort Dropdown */}
            <select className="bg-white/5 border border-white/10 rounded-lg py-3 px-5 text-xs font-bold uppercase tracking-wider text-white focus:border-blue-500 focus:outline-none transition-all duration-200 cursor-pointer">
              <option className="bg-[#0f0f0f] text-white">Sort by Featured</option>
              <option className="bg-[#0f0f0f] text-white">Price: Low to High</option>
              <option className="bg-[#0f0f0f] text-white">Price: High to Low</option>
              <option className="bg-[#0f0f0f] text-white">Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        
        {/* Load More Button */}
        <div className="mt-20 text-center">
          <button className="px-10 py-4 border border-white/20 hover:border-white/40 rounded-full font-bold uppercase text-xs tracking-widest text-white hover:bg-white/5 hover:scale-102 active:scale-95 transition-all duration-200 cursor-pointer">
            Load More Models
          </button>
        </div>
      </div>
    </div>
  );
}

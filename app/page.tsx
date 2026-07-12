import { Metadata } from 'next';
import { HeroSlider } from '@/components/ui/HeroSlider';
import { ProductCard } from '@/components/ui/ProductCard';
import Link from 'next/link';
import Image from 'next/image';
import { Shield, Zap, Battery, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Electric Quad Bikes UK | Premium Electric ATV | e-quadbike.co.uk',
  description: 'Discover premium electric quad bikes for adults, kids, and off-road adventures. Shop high-performance battery-powered ATVs with fast UK delivery.',
};

const CATEGORIES = [
  { 
    name: 'Adult ATVs', 
    href: '/categories/adult', 
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-8346987.jpg?v=1753820233',
    description: 'Powerful, instant-torque off-road models.'
  },
  { 
    name: 'Kids Quads', 
    href: '/categories/kids', 
    image: 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-5974147.jpg?v=1753820230',
    description: 'Safe, speed-restricted electric mini quads.'
  },
  { 
    name: 'Cargo E-bikes', 
    href: '/categories/cargo-ebike', 
    image: 'https://www.happyrunsports.com/cdn/shop/files/G70-cargo-ebike-happyrun.jpg?v=1775823853',
    description: 'Premium, heavy-duty cargo e-bikes for high capacity utility.'
  },
];

const TEASERS = [
  {
    type: 'Featured Model',
    typeColor: 'text-blue-500',
    title: 'Volt-X Pro 500',
    desc: 'Heavy-Duty Ready',
    action: 'From £5,499',
    actionColor: 'text-blue-400',
  },
  {
    type: 'Efficiency',
    typeColor: 'text-emerald-500',
    title: '60 Mile Range',
    desc: 'Fast Charging Enabled',
    action: '2.5hr Full Charge',
    actionColor: 'text-blue-400 italic',
  },
  {
    type: 'Eco-Friendly',
    typeColor: 'text-emerald-500',
    title: '0 Emissions',
    desc: 'Perfect for Indoor Use',
    action: 'Clean Tech',
    actionColor: 'text-blue-400',
  },
];

const FEATURED_PRODUCTS = [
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
    id: '15',
    title: 'Neon Titan X: The Next-Level Junior 60V 2000W Electric Dirt Bike',
    slug: 'neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-p598671887',
    price: 1199,
    category: 'Kids / Off-Road',
    image: 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-5974147.jpg?v=1753820230',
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
    id: '21',
    title: 'BRZ Racoon Pro 84v 60ah 12kw Road Legal Electric Dirt Bike',
    slug: 'brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-p677985061',
    price: 4500,
    category: 'Adult / Off-Road / Road Legal',
    image: 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-6813340.jpg?v=1753820227',
    isNew: true,
  },
  {
    id: '7',
    title: 'HappyRun G300 Pro Electric Dirt Bike',
    slug: 'happyrun-electric-dirt-bike-g300-pro',
    price: 1479,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black.jpg?v=1783506718',
  },
  {
    id: '11',
    title: 'HappyRun G300 SE Electric Mini Dirt Bike',
    slug: 'happyrun-electric-dirt-bike-g300-se',
    price: 619,
    category: 'Kids / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE.jpg?v=1775038648',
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
    id: '8',
    title: 'HappyRun F18 Mid-Drive Electric Dirt Bike',
    slug: 'happyrun-f18-electric-dirt-bike-with-mid-drive-for-teens-adults',
    price: 935,
    category: 'Adult / Off-Road',
    image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153',
  },
  {
    id: '23',
    title: 'HappyRun G70 UL 2849 Certified Dual Battery Fast Electric Cargo Bike',
    slug: 'happyrun-g70-dual-battery-fast-electric-cargo-bike',
    price: 1299,
    category: 'Cargo E-bike',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70-Black.jpg?v=1783506554',
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "e-quadbike.co.uk",
    "url": "https://e-quadbike.co.uk",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://e-quadbike.co.uk/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="relative bg-[#050505] text-white overflow-hidden">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <HeroSlider />

      {/* Featured Teaser Bar from the Elegant Dark Design */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {TEASERS.map((teaser, idx) => (
            <div 
              key={idx} 
              className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md group hover:border-blue-500/50 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className={`${teaser.typeColor} text-xs font-bold uppercase mb-2 tracking-wider`}>
                  {teaser.type}
                </div>
                <div className="text-xl font-extrabold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                  {teaser.title}
                </div>
                <div className="text-sm text-gray-400 mt-1 mb-4">
                  {teaser.desc}
                </div>
              </div>
              <div className={`${teaser.actionColor} text-sm font-semibold tracking-wide`}>
                {teaser.action}
              </div>
            </div>
          ))}

          {/* Action Teaser Box */}
          <Link href="/about" className="bg-blue-600 hover:bg-blue-500 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 shadow-lg shadow-blue-600/10 hover:scale-[1.01]">
            <div className="text-white font-extrabold text-lg leading-snug">
              Why switch to Electric?
            </div>
            <div className="text-xs text-blue-100 flex items-center gap-2 mt-4 font-semibold tracking-wider uppercase">
              Learn the benefits
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-transparent border-t border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-blue-950/5 to-[#050505] pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="mb-3 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
              Premium Collections
            </div>
            <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-4 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base">
              Find the perfect electric quad bike for your needs. We offer a wide range of state-of-the-art battery-powered ATVs for all ages and applications.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CATEGORIES.map((category) => (
              <Link 
                key={category.name} 
                href={category.href} 
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden p-3 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0d0d0d]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-2xl font-heading font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center text-blue-400 font-bold text-xs tracking-wider uppercase gap-1 group-hover:translate-x-1 transition-transform">
                    View Collection <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-[#0a0a0a] border-t border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-blue-950/5 to-[#050505] pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="mb-3 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
              The Best Sellers
            </div>
            <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-4 tracking-tight">
              Featured Electric Models
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base">
              Explore our top-performing premium vehicles. Handpicked for quality, power, and durability.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          {/* View All Button */}
          <div className="mt-16 text-center">
            <Link 
              href="/shop" 
              className="inline-flex items-center gap-2 border border-white/20 hover:border-blue-500 hover:bg-blue-500/10 text-white font-bold text-xs uppercase tracking-widest rounded-full px-10 py-4 transition-all duration-300"
            >
              View Full Inventory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Electric Section */}
      <section className="py-24 bg-[#080808] border-t border-b border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="mb-4 inline-flex px-3 py-1 border border-emerald-500/20 bg-emerald-500/5 rounded-full text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">
                Eco-Friendly Powerhouse
              </div>
              <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight">
                Why Choose an<br />Electric Quad Bike?
              </h2>
              <div className="prose prose-invert max-w-none text-gray-400">
                <p className="mb-8 text-base">
                  The shift to electric is transforming off-road vehicles. An <strong>electric quad bike</strong> offers significant advantages over traditional petrol models, from reduced running costs to whisper-quiet operation.
                </p>
                <div className="space-y-6 mt-8">
                  <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Zap className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">Instant Torque & Power</h4>
                      <p className="text-sm text-gray-400">Electric motors deliver 100% of their torque instantly, providing incredible acceleration and towing capability for off-road and utility work.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Shield className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">Zero Emissions & Quiet</h4>
                      <p className="text-sm text-gray-400">Perfect for nature reserves, estates, and early morning work. No exhaust fumes and minimal noise disruption.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Battery className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">Low Maintenance & Fast Charging</h4>
                      <p className="text-sm text-gray-400">No oil changes, no spark plugs, no engine filters. Fewer moving parts mean lower servicing costs and less downtime.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Visual Benefits Container */}
            <div className="relative h-[650px] rounded-2xl overflow-hidden bg-slate-900 border border-white/10 group">
              <Image 
                src="https://picsum.photos/seed/electric-benefits/800/1200" 
                alt="Electric Quad Bike Benefits" 
                fill 
                className="object-cover filter brightness-[0.75] group-hover:scale-102 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Quick Spec Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-400">Featured Innovation</span>
                </div>
                <p className="text-white font-extrabold text-lg">Volt-X Liquid Cooled Motor</p>
                <p className="text-xs text-gray-400 mt-1">High-density battery pack delivers up to 60 miles per single 2.5 hour fast-charge cycle.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* SEO Content Section */}
      <section className="py-24 bg-transparent relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-blue-950/5 to-[#050505] pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-extrabold text-white mb-4 tracking-tight">Premium Electric Quad Bikes UK</h2>
            <p className="text-gray-400 text-lg">Your trusted authorized UK dealer for all-terrain battery-powered EVs.</p>
          </div>
          <div className="space-y-6 text-sm leading-relaxed text-gray-400">
            <p>
              Welcome to <Link href="/" className="text-white hover:text-blue-400 font-semibold underline underline-offset-4">e-quadbike.co.uk</Link>, the premier destination to <strong>buy electric quad bikes in the UK</strong>. Whether you are looking for a heavy-duty <strong>electric utility quad bike</strong> for challenging tasks, a thrilling <strong>electric off road quad bike</strong> for weekend adventures, or safe and reliable <strong>kids electric quad bikes</strong>, our curated selection represents the pinnacle of modern EV technology. 
            </p>
            <p>
              The demand for an <strong>electric ATV UK</strong> wide has surged as more riders recognize the unparalleled benefits of battery power. Our <strong>adult electric quad bikes</strong> deliver exceptional torque and towing capacity without the noise, emissions, or intense maintenance associated with petrol engines. For heavy-duty workers and estate managers, an <strong>electric utility ATV</strong> provides a silent, efficient workhorse that won&apos;t disturb wildlife or produce harmful exhaust fumes.
            </p>
            <p>
              We pride ourselves on being a leading <strong>electric quad bike dealer UK</strong>, offering models that feature long battery life, fast charging capabilities, and robust build quality. Explore our range of <strong>premium electric quad bikes UK</strong> today and embrace the eco-friendly future of all-terrain vehicles.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

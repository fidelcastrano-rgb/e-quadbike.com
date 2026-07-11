import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us | e-quadbike.co.uk',
  description: 'Learn about e-quadbike.co.uk, the leading supplier of premium electric quad bikes and ATVs in the United Kingdom.',
  openGraph: {
    title: 'About Us | e-quadbike.co.uk',
    description: 'Learn about e-quadbike.co.uk, the leading supplier of premium electric quad bikes and ATVs in the United Kingdom.',
    url: 'https://www.e-quadbike.co.uk/about',
  },
  alternates: {
    canonical: 'https://www.e-quadbike.co.uk/about',
  }
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "e-quadbike.co.uk",
      "description": "Leading supplier of premium electric quad bikes and ATVs in the UK.",
      "url": "https://e-quadbike.co.uk"
    }
  };

  return (
    <div className="bg-[#050505] text-white">
      {/* Schema Integration */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Header */}
      <div className="relative h-[400px] w-full bg-[#0d0d0d] flex items-center justify-center border-b border-white/5">
        <Image
          src="https://picsum.photos/seed/about/1920/600"
          alt="About e-quadbike"
          fill
          className="object-cover opacity-30 filter brightness-75 contrast-110"
          referrerPolicy="no-referrer"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="mb-4 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
            Our Mission & DNA
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-4 tracking-tighter">
            Leading the Electric Revolution
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Providing the United Kingdom with premium, high-performance, eco-friendly all-terrain vehicles.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Card Wrapper matching Elegant Dark card aesthetics */}
          <div className="bg-white/5 border border-white/10 p-8 sm:p-12 rounded-2xl backdrop-blur-md space-y-10">
            
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-1.5 h-6 bg-blue-500 rounded-full inline-block"></span>
                Our Mission
              </h2>
              <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                At e-quadbike.co.uk, our mission is to accelerate the transition to sustainable off-road transport. We believe that electric quad bikes represent the future of utility and recreational ATVs, offering superior performance with zero emissions.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/5 pt-8">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-1.5 h-6 bg-emerald-500 rounded-full inline-block"></span>
                Why Choose Electric?
              </h2>
              <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                The shift from petrol to electric is not just about the environment; it is about performance. Our electric quad bikes deliver instant torque, making them incredible machines for challenging terrain. Furthermore, the whisper-quiet operation ensures that nature rides are completely undisturbed.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/5 pt-8">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-1.5 h-6 bg-blue-500 rounded-full inline-block"></span>
                Quality and Warranty
              </h2>
              <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                We partner with top-tier manufacturers to bring you vehicles that are built to last. Every quad bike we sell comes with a comprehensive UK warranty and is backed by our dedicated support team.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

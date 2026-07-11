import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Mock DB
const POSTS = {
  'complete-guide-electric-quad-bikes-uk': {
    title: 'The Complete Guide to Electric Quad Bikes in the UK',
    content: '<p class="text-gray-300 leading-relaxed text-base sm:text-lg mb-6">Electric quad bikes are revolutionizing the off-road landscape. Unlike traditional petrol ATVs, they offer zero emissions, near-silent operation, and instant torque delivery right from a standstill. This makes them ideal for agriculture, residential estate patrol, and green recreation.</p><h3 class="text-xl font-bold text-white mt-8 mb-4">Legality in the UK</h3><p class="text-gray-300 leading-relaxed text-base sm:text-lg mb-6">To ride an electric quad bike on UK public roads, the vehicle must be homologated, display license plates, have insurance and road tax (which is £0 for electric vehicles), and the driver must hold a valid full UK driver license. Off-road use on private land requires no license or registration.</p>',
    date: '2023-10-15',
  },
  'electric-vs-petrol-quad-bikes': {
    title: 'Electric vs Petrol Quad Bikes: Which Is Better?',
    content: '<p class="text-gray-300 leading-relaxed text-base sm:text-lg mb-6">The debate between electric and petrol quad bikes is increasingly leaning towards electric. While petrol models still have an edge in extreme long-distance endurance, electric ATVs dominate in maintenance costs, noise pollution, and immediate power delivery.</p><h3 class="text-xl font-bold text-white mt-8 mb-4">Key Comparison Pillars</h3><p class="text-gray-300 leading-relaxed text-base sm:text-lg mb-6">Electric models require practically zero engine maintenance (no spark plugs, filters, or oil changes) and run on pennies per charge, while petrol ATVs face climbing fuel costs and complex mechanical upkeep.</p>',
    date: '2023-11-02',
  }
};

export async function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const resolvedParams = await params;
  const post = (POSTS as any)[resolvedParams.slug];
  if (!post) return { title: 'Post Not Found' };
  
  const desc = post.content.substring(0, 150).replace(/<[^>]+>/g, '') + '...';
  
  return {
    title: `${post.title} | e-quadbike.co.uk Blog`,
    description: desc,
    openGraph: {
      title: `${post.title} | e-quadbike.co.uk Blog`,
      description: desc,
      url: `https://www.e-quadbike.co.uk/blog/${resolvedParams.slug}`,
      type: 'article',
      publishedTime: post.date,
    },
    alternates: {
      canonical: `https://www.e-quadbike.co.uk/blog/${resolvedParams.slug}`,
    }
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = (POSTS as any)[resolvedParams.slug];

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "datePublished": post.date,
    "author": {
      "@type": "Organization",
      "name": "e-quadbike.co.uk"
    }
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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        {/* Breadcrumb Navigation */}
        <nav className="text-sm mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-gray-400 font-medium">
            <li>
              <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            </li>
            <li>
              <span className="text-gray-600">/</span>
            </li>
            <li>
              <Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link>
            </li>
            <li>
              <span className="text-gray-600">/</span>
            </li>
            <li className="text-white font-semibold truncate max-w-[200px] sm:max-w-none" aria-current="page">
              {post.title}
            </li>
          </ol>
        </nav>

        {/* Back link */}
        <div className="mb-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Articles
          </Link>
        </div>

        <article className="bg-white/5 border border-white/10 p-8 sm:p-12 rounded-2xl backdrop-blur-md">
          <header className="mb-10 pb-8 border-b border-white/5">
            <time className="text-blue-400 font-extrabold mb-3 block text-xs tracking-widest uppercase">
              {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </time>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white leading-tight tracking-tight">
              {post.title}
            </h1>
          </header>
          
          {/* Post Content */}
          <div 
            className="prose prose-invert prose-blue max-w-none text-gray-300 leading-relaxed text-sm sm:text-base space-y-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </div>
  );
}

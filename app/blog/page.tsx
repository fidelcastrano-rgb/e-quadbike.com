import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog | Electric Quad Bike News & Guides | e-quadbike.co.uk',
  description: 'Read the latest news, buying guides, and maintenance tips for electric quad bikes and ATVs in the UK.',
  openGraph: {
    title: 'Blog | Electric Quad Bike News & Guides | e-quadbike.co.uk',
    description: 'Read the latest news, buying guides, and maintenance tips for electric quad bikes and ATVs in the UK.',
    url: 'https://www.e-quadbike.co.uk/blog',
  },
  alternates: {
    canonical: 'https://www.e-quadbike.co.uk/blog',
  }
};

const POSTS = [
  {
    title: 'The Complete Guide to Electric Quad Bikes in the UK',
    slug: 'complete-guide-electric-quad-bikes-uk',
    excerpt: 'Everything you need to know about buying, owning, and riding an electric ATV in the United Kingdom.',
    date: '2023-10-15',
  },
  {
    title: 'Electric vs Petrol Quad Bikes: Which Is Better?',
    slug: 'electric-vs-petrol-quad-bikes',
    excerpt: 'A comprehensive comparison between battery-powered and traditional combustion engine quad bikes.',
    date: '2023-11-02',
  },
];

export default function BlogPage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen py-24 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/15 via-transparent to-transparent pointer-events-none z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
        <div className="mb-16">
          <div className="mb-4 inline-flex px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-wider text-blue-400 font-semibold">
            Guides & Perspectives
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white tracking-tighter mb-4">
            Latest Articles
          </h1>
          <p className="text-lg text-gray-400 max-w-xl">
            News, deep dives, tech guides, and industry updates from the off-road electric ATV ecosystem.
          </p>
        </div>

        <div className="grid gap-8">
          {POSTS.map(post => (
            <article 
              key={post.slug} 
              className="bg-white/5 border border-white/10 p-8 sm:p-10 rounded-2xl backdrop-blur-md hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group"
            >
              <div className="text-[10px] text-blue-400 font-extrabold uppercase tracking-widest mb-3">
                {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
              <Link href={`/blog/${post.slug}`} className="block">
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white group-hover:text-blue-400 transition-colors mb-4 tracking-tight leading-snug">
                  {post.title}
                </h2>
              </Link>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
                {post.excerpt}
              </p>
              <Link 
                href={`/blog/${post.slug}`} 
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-blue-300 transition-colors"
              >
                Read full article &rarr;
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

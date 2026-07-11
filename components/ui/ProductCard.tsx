import Image from 'next/image';
import Link from 'next/link';
import { Heart, Zap } from 'lucide-react';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  slug: string;
  isNew?: boolean;
}

export function ProductCard({ title, price, image, category, slug, isNew }: ProductCardProps) {
  return (
    <div className="group relative flex flex-col bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md transition-all duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5">
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden bg-[#0d0d0d]">
        {isNew && (
          <div className="absolute top-4 left-4 z-10 border border-emerald-500/30 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-widest px-3 py-1 rounded-full flex items-center gap-1 uppercase">
            <Zap className="h-3 w-3" /> NEW TECH
          </div>
        )}
        <button className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-red-500 hover:bg-white/15 hover:border-red-500/30 backdrop-blur-md transition-all">
          <Heart className="h-4 w-4" />
        </button>
        <Link href={`/shop/${slug}`} className="block w-full h-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.85]"
            referrerPolicy="no-referrer"
          />
        </Link>
      </div>
      
      {/* Product Information */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="text-[10px] font-extrabold text-blue-400 mb-2 uppercase tracking-widest">{category}</div>
        <Link href={`/shop/${slug}`} className="hover:text-blue-400 transition-colors">
          <h3 className="font-heading font-extrabold text-base sm:text-lg text-white mb-2 line-clamp-2 leading-snug">
            {title}
          </h3>
        </Link>
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
          <span className="text-xl font-black text-white">£{price.toLocaleString()}</span>
          <Link 
            href={`/shop/${slug}`}
            className="text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-blue-300 transition-colors"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

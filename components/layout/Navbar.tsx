import Link from 'next/link';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#050505]/75 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo Brand with Elegant Accent Square */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-5 h-5 bg-gradient-to-tr from-blue-500 to-emerald-400 rotate-45 group-hover:rotate-90 transition-transform duration-300 rounded-sm" />
              <span className="font-heading text-2xl font-black tracking-tighter text-white">
                e<span className="text-blue-400">-</span>quadbike
              </span>
            </Link>
          </div>
          
          {/* Navigation links with Elegant Hover states */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link href="/shop" className="text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-blue-400 transition-colors">Shop</Link>
            <Link href="/categories/adult" className="text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-blue-400 transition-colors">Adult</Link>
            <Link href="/categories/kids" className="text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-blue-400 transition-colors">Kids</Link>
            <Link href="/categories/cargo-ebike" className="text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-blue-400 transition-colors">Cargo E-bike</Link>
            <Link href="/about" className="text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-blue-400 transition-colors">About</Link>
          </nav>

          {/* Actions panel */}
          <div className="flex items-center gap-5">
            <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors" aria-label="Search">
              <Search className="h-4.5 w-4.5" />
            </button>
            <Link href="/shop" className="p-2 text-gray-400 hover:text-blue-400 transition-colors relative" aria-label="Cart">
              <ShoppingCart className="h-4.5 w-4.5" />
              <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-blue-500 rounded-full" />
            </Link>
            <button className="md:hidden p-2 text-gray-400 hover:text-blue-400 transition-colors" aria-label="Menu">
              <Menu className="h-4.5 w-4.5" />
            </button>
            
            {/* Elegant Call to Action Button */}
            <Link 
              href="/shop" 
              className="hidden md:inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 hover:scale-[1.02] active:scale-95 duration-200 transition-all cursor-pointer"
            >
              Order Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

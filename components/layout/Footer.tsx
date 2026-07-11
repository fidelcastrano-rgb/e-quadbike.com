import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] text-gray-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-4 h-4 bg-gradient-to-tr from-blue-500 to-emerald-400 rotate-45 group-hover:rotate-90 transition-transform duration-300 rounded-sm" />
              <span className="font-heading text-2xl font-black tracking-tighter text-white">
                e<span className="text-blue-400">-</span>quadbike
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-gray-400">
              Premium electric quad bikes for adults, kids, and off-road adventures. Power your journey with next-gen zero emission motors.
            </p>
            {/* Social handles with hover effect */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"><Facebook className="h-4 w-4" /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"><Youtube className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-white mb-6">Shop Fleet</h3>
            <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider">
              <li><Link href="/shop" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-1">All Quad Bikes <ArrowUpRight className="w-3 h-3 text-gray-600" /></Link></li>
              <li><Link href="/categories/adult" className="text-gray-400 hover:text-blue-400 transition-colors">Adult ATVs</Link></li>
              <li><Link href="/categories/kids" className="text-gray-400 hover:text-blue-400 transition-colors">Kids Quads</Link></li>
              <li><Link href="/categories/cargo-ebike" className="text-gray-400 hover:text-blue-400 transition-colors">Cargo E-bikes</Link></li>
              <li><Link href="/categories/off-road" className="text-gray-400 hover:text-blue-400 transition-colors">Off-Road Models</Link></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-white mb-6">Support</h3>
            <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider">
              <li><Link href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-blue-400 transition-colors">FAQ</Link></li>
              <li><Link href="/delivery" className="text-gray-400 hover:text-blue-400 transition-colors">Delivery Info</Link></li>
              <li><Link href="/warranty" className="text-gray-400 hover:text-blue-400 transition-colors">Warranty & Service</Link></li>
              <li><Link href="/returns" className="text-gray-400 hover:text-blue-400 transition-colors">Returns Policy</Link></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-white mb-6">Legal</h3>
            <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider">
              <li><Link href="/terms" className="text-gray-400 hover:text-blue-400 transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="text-gray-400 hover:text-blue-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
          
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          <p>&copy; {new Date().getFullYear()} e-quadbike.co.uk. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span>Secure SSL Encrypted Checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

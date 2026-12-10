import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, Headphones } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-[#0A192F] text-slate-300 mt-16 pb-20 md:pb-0">
      {/* Trust Pillars Strip */}
      <div className="border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Next-Day Express</p>
              <p className="text-xs text-slate-400">Free shipping over $100</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Verified Sellers Only</p>
              <p className="text-xs text-slate-400">100% authentic warranty</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Encrypted Checkout</p>
              <p className="text-xs text-slate-400">UPI, Cards & Cash on Delivery</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">24/7 Concierge</p>
              <p className="text-xs text-slate-400">Instant returns & support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <BrandLogo dark subtitle />
          <p className="text-sm text-slate-400 mt-4 max-w-sm leading-relaxed">
            NOVAMART connects discerning shoppers with verified global brands, independent electronics studios, and everyday makers inside one seamless, trusted marketplace.
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            <Link
              to="/auth/seller-register"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
            >
              Sell on NOVAMART
            </Link>
            <Link
              to="/admin-dashboard"
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              Admin Console
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Marketplace</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/products?category=Mobiles" className="hover:text-white transition-colors">Mobiles</Link></li>
            <li><Link to="/products?category=Laptops" className="hover:text-white transition-colors">Laptops & Compute</Link></li>
            <li><Link to="/products?category=Electronics" className="hover:text-white transition-colors">Electronics</Link></li>
            <li><Link to="/products?category=Gaming" className="hover:text-white transition-colors">Gaming</Link></li>
            <li><Link to="/compare" className="hover:text-white transition-colors">Compare Products</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Customer Care</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/account" className="hover:text-white transition-colors">My Account</Link></li>
            <li><Link to="/track-order" className="hover:text-white transition-colors">Track Your Order</Link></li>
            <li><Link to="/account?tab=orders" className="hover:text-white transition-colors">Returns & Refunds</Link></li>
            <li><Link to="/support" className="hover:text-white transition-colors">Help Center</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Company & Legal</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About NOVAMART</Link></li>
            <li><Link to="/seller-dashboard" className="hover:text-white transition-colors">Seller Central</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} NOVAMART Commerce Inc. Everything You Need. One Marketplace.</p>
          <p>Enterprise Multi-Vendor Platform • Buyer Protection Guaranteed</p>
        </div>
      </div>
    </footer>
  );
}

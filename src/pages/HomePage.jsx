import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Flame,
  Clock,
  Cpu,
  Award,
  TrendingUp,
  Store,
  CheckCircle2,
  Eye,
  Star,
  ChevronRight,
} from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import ProductCard from '../components/ui/ProductCard';
import CategoryIcon from '../components/ui/CategoryIcon';
import { BRANDS } from '../data/marketplaceData';
import { useMarketplace } from '../context/MarketplaceContext';

function SectionHeader({ icon: Icon, title, subtitle, linkTo = '/products', linkLabel = 'View All', accent = 'text-blue-600' }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
      <div>
        <div className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${accent} mb-1`}>
          {Icon && <Icon className="w-4 h-4" />}
          <span>{subtitle}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] tracking-tight">{title}</h2>
      </div>
      <Link
        to={linkTo}
        className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 group shrink-0"
      >
        <span>{linkLabel}</span>
        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}

export default function HomePage() {
  const { products, categories, recentlyViewed, banners } = useMarketplace();
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 21600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const activeHeroBanner = banners.find((b) => b.active && b.placement === 'Homepage Hero') || banners[0];

  const trendingProducts = products.filter((p) => p.sections?.includes('trending')).slice(0, 4);
  const dealProducts = products.filter((p) => p.sections?.includes('deals')).slice(0, 4);
  const topElectronics = products.filter((p) => p.sections?.includes('topElectronics')).slice(0, 4);
  const recommendedProducts = products.filter((p) => p.sections?.includes('recommended')).slice(0, 4);
  const newArrivals = products.filter((p) => p.sections?.includes('newArrivals')).slice(0, 4);
  const bestSellers = products.filter((p) => p.sections?.includes('bestSellers')).slice(0, 4);
  const recentProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <StorefrontLayout>
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-10">
        <div className="relative rounded-3xl overflow-hidden hero-gradient text-white shadow-elevated">
          {/* Subtle decorative glows */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 right-1/3 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid lg:grid-cols-12 gap-8 items-center p-7 sm:p-10 lg:p-14">
            <div className="lg:col-span-6 space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold tracking-wide text-blue-200">
                <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                <span>{activeHeroBanner?.badge || 'UP TO 35% OFF'} • NOVAMART FLAGSHIP EVENT</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08]">
                Discover Everything.{' '}
                <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
                  Shop Smarter.
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
                Explore flagship electronics, precision studio gear, and modern lifestyle essentials from verified global makers — backed by next-day delivery and buyer protection.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/products"
                  className="px-7 py-3.5 rounded-2xl electric-gradient text-white font-bold text-sm sm:text-base inline-flex items-center gap-2 shadow-glow hover:scale-[1.02] transition-transform"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#featured-categories"
                  className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base transition-colors"
                >
                  Explore Categories
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 max-w-lg">
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white">50K+</p>
                  <p className="text-xs text-slate-400">Verified Products</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white">1,200+</p>
                  <p className="text-xs text-slate-400">Trusted Sellers</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-white">4.9 ★</p>
                  <p className="text-xs text-slate-400">Buyer Rating</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#0A192F]">
                <img
                  src="/images/hero-showcase.jpg"
                  alt="NOVAMART Flagship Electronics Showcase"
                  className="w-full h-[280px] sm:h-[380px] lg:h-[420px] object-cover"
                />
                {/* Floating promo badge */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-72 p-3.5 rounded-2xl bg-[#0A192F]/85 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">Flash Tech Savings</p>
                    <p className="text-sm font-bold text-white">Code: TECH50 for $50 Off</p>
                  </div>
                  <Link
                    to="/products?category=Electronics"
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shrink-0"
                  >
                    Claim
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. TRENDING PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader
          icon={TrendingUp}
          subtitle="Live Marketplace Momentum"
          title="Trending Products"
          linkTo="/products?sort=popular"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 2. BEST DEALS OF THE DAY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="rounded-3xl bg-gradient-to-br from-blue-50 via-white to-indigo-50/70 border border-blue-100 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
                <Flame className="w-4 h-4" />
                <span>Limited-Time Markdowns</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F]">Best Deals of the Day</h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#0A192F] text-white text-sm font-bold shadow-soft">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>Ends in</span>
                <span className="font-mono text-sky-300">
                  {hrs}:{mins}:{secs}
                </span>
              </div>
              <Link to="/products?discount=20" className="text-sm font-bold text-blue-600 hover:underline">
                All Deals
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dealProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. TOP SELLING ELECTRONICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader
          icon={Cpu}
          subtitle="Flagship Hardware"
          title="Top Selling Electronics"
          linkTo="/products?category=Electronics"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {topElectronics.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. FEATURED CATEGORIES */}
      <section id="featured-categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader
          icon={Sparkles}
          subtitle="Browse by Department"
          title="Featured Categories"
          linkTo="/products"
          linkLabel="Explore Full Catalog"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col items-center text-center hover:shadow-elevated hover:border-blue-300 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.accent} text-white flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}
              >
                <CategoryIcon name={cat.icon} className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mt-3.5 group-hover:text-blue-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{cat.count} products</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. RECOMMENDED FOR YOU */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader
          icon={Sparkles}
          subtitle="Curated For Your Interests"
          title="Recommended For You"
          linkTo="/products"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. POPULAR BRANDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader
          icon={Award}
          subtitle="Official Flagship Partners"
          title="Popular Brands"
          linkTo="/products"
          linkLabel="Browse Brands"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {BRANDS.map((brand) => (
            <Link
              key={brand.name}
              to={`/products?brand=${encodeURIComponent(brand.name)}`}
              className="group bg-white rounded-2xl border border-slate-200/80 p-5 hover:border-blue-300 hover:shadow-elevated transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0A192F] text-white font-extrabold text-sm flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                {brand.name.slice(0, 2).toUpperCase()}
              </div>
              <h3 className="font-extrabold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                {brand.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{brand.tagline}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-xs">
                <span className="font-semibold text-slate-700 inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {brand.rating}
                </span>
                <span className="text-slate-400">{brand.products} items</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader
          icon={Sparkles}
          subtitle="Freshly Launched"
          title="New Arrivals"
          linkTo="/products?sort=newest"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 8. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader
          icon={Award}
          subtitle="Customer Favorites"
          title="Best Sellers"
          linkTo="/products?sort=rating"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 9. RECENTLY VIEWED PRODUCTS */}
      {recentProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <SectionHeader
            icon={Eye}
            subtitle="Pick Up Where You Left Off"
            title="Recently Viewed Products"
            linkTo="/products"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 10. BECOME A SELLER PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="relative rounded-3xl overflow-hidden hero-gradient text-white p-8 sm:p-12 shadow-elevated">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-600/20 to-transparent pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider">
                <Store className="w-3.5 h-3.5" /> NOVAMART Partner Network
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Scale Your Brand Across Millions of Ready Buyers
              </h2>
              <p className="text-slate-300 text-base max-w-2xl">
                Launch your multi-vendor storefront in minutes with real-time inventory tools, instant payouts, automated fulfillment labels, and transparent 8%–14% commissions.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zero monthly setup fee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 48-hour payouts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dedicated Seller Analytics
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to="/auth/seller-register"
                className="px-7 py-4 rounded-2xl electric-gradient text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-glow hover:scale-[1.02] transition-transform"
              >
                <span>Start Selling Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/seller-dashboard"
                className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm inline-flex items-center justify-center"
              >
                Preview Seller Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </StorefrontLayout>
  );
}

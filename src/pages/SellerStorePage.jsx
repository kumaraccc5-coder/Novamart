import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldCheck, Star, MapPin, Clock, Users, Check } from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import ProductCard from '../components/ui/ProductCard';
import { useMarketplace } from '../context/MarketplaceContext';

export default function SellerStorePage() {
  const { sellerId } = useParams();
  const { sellers, products, showToast } = useMarketplace();
  const seller = sellers.find((s) => s.id === sellerId) || sellers[0];
  const sellerProducts = products.filter((p) => p.sellerId === seller.id);
  const [following, setFollowing] = useState(false);

  return (
    <StorefrontLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Store Header Banner */}
        <div className="rounded-3xl hero-gradient text-white p-7 sm:p-10 shadow-elevated">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl electric-gradient flex items-center justify-center text-2xl font-extrabold shadow-glow shrink-0">
                {seller.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold">{seller.name}</h1>
                  {seller.verified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Official Store
                    </span>
                  )}
                </div>
                <p className="text-slate-300 text-sm max-w-2xl">{seller.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                  <span className="inline-flex items-center gap-1 font-bold text-amber-300">
                    <Star className="w-4 h-4 fill-amber-300" /> {seller.rating} ({seller.reviews} reviews)
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-4 h-4 text-sky-300" /> {seller.followers} Followers
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-sky-300" /> {seller.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4 text-sky-300" /> Replies {seller.responseTime}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setFollowing(!following);
                showToast(following ? `Unfollowed ${seller.name}` : `Following ${seller.name}!`);
              }}
              className={`px-6 py-3 rounded-2xl font-bold text-sm inline-flex items-center gap-2 shrink-0 transition-all ${
                following
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-[#0A192F] hover:bg-blue-50'
              }`}
            >
              {following && <Check className="w-4 h-4" />}
              {following ? 'Following Store' : '+ Follow Store'}
            </button>
          </div>
        </div>

        {/* Store Catalog */}
        <div>
          <h2 className="text-xl font-extrabold text-[#0A192F] mb-5">
            Products by {seller.name} ({sellerProducts.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sellerProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </StorefrontLayout>
  );
}

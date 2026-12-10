import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Truck, GitCompare, Check } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';

export default function ProductCard({ product, layout = 'grid' }) {
  const { wishlist, toggleWishlist, addToCart, compareList, toggleCompare } = useMarketplace();
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.includes(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  if (layout === 'list') {
    return (
      <div className="group bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:shadow-elevated hover:border-blue-200 transition-all duration-300">
        <Link
          to={`/product/${product.id}`}
          className="relative w-full sm:w-56 h-52 shrink-0 rounded-xl bg-slate-50 overflow-hidden flex items-center justify-center p-4"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
          {product.discount > 0 && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0A192F] text-white text-xs font-bold">
              -{product.discount}%
            </span>
          )}
        </Link>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 mb-1">
                  <span>{product.brand}</span>
                  <span className="text-slate-300">•</span>
                  <Link to={`/seller/${product.sellerId}`} className="text-slate-500 hover:text-blue-600">
                    {product.sellerName}
                  </Link>
                </div>
                <Link
                  to={`/product/${product.id}`}
                  className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-2"
                >
                  {product.name}
                </Link>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => toggleCompare(product.id)}
                  title="Compare product"
                  className={`p-2 rounded-xl border transition-colors ${
                    isCompared
                      ? 'bg-blue-50 border-blue-200 text-blue-600'
                      : 'bg-white border-slate-200 text-slate-500 hover:text-blue-600'
                  }`}
                >
                  <GitCompare className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  title="Save to wishlist"
                  className={`p-2 rounded-xl border transition-colors ${
                    isWishlisted
                      ? 'bg-rose-50 border-rose-200 text-rose-600'
                      : 'bg-white border-slate-200 text-slate-500 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-slate-500">({product.reviewCount.toLocaleString()} reviews)</span>
              {product.badge && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
                  {product.badge}
                </span>
              )}
            </div>

            <p className="text-sm text-slate-600 mt-3 line-clamp-2">{product.description}</p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-extrabold text-[#0A192F]">${product.price.toLocaleString()}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-slate-400 line-through">${product.originalPrice.toLocaleString()}</span>
                )}
              </div>
              <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
                <Truck className="w-3.5 h-3.5" />
                {product.deliveryText}
              </p>
            </div>

            <button
              onClick={handleAdd}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-all ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0A192F] hover:bg-blue-600 text-white shadow-soft'
              }`}
            >
              {justAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              {justAdded ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col hover:shadow-elevated hover:border-blue-200/90 hover:-translate-y-0.5 transition-all duration-300">
      {/* Image area */}
      <Link to={`/product/${product.id}`} className="relative aspect-[4/3] bg-slate-50 overflow-hidden p-4 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.discount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#0A192F] text-white text-[11px] font-bold shadow-sm">
              -{product.discount}%
            </span>
          )}
          {product.badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-blue-600/95 text-white text-[11px] font-semibold shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist & Compare floating controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Toggle wishlist"
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition-all ${
              isWishlisted
                ? 'bg-rose-500 border-rose-500 text-white'
                : 'bg-white/95 border-slate-200 text-slate-600 hover:text-rose-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            aria-label="Compare product"
            title="Add to compare"
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition-all ${
              isCompared
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white/95 border-slate-200 text-slate-600 hover:text-blue-600'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-semibold text-blue-600">{product.brand}</span>
            <div className="flex items-center gap-1 font-semibold text-slate-700">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="font-bold text-slate-900 text-sm sm:text-[15px] leading-snug hover:text-blue-600 transition-colors line-clamp-2 min-h-[2.5rem]"
          >
            {product.name}
          </Link>

          <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-2">
            <Truck className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{product.deliveryText}</span>
          </p>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-[#0A192F]">${product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">${product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            {product.stock <= 10 && (
              <span className="text-[11px] font-semibold text-amber-600">Only {product.stock} left</span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`w-full py-2.5 px-3 rounded-xl font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-blue-600 text-white'
            }`}
          >
            {justAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
            {justAdded ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

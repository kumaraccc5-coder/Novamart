import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, X, GitCompare, CheckCircle2, ArrowRight } from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import { useMarketplace } from '../context/MarketplaceContext';

export default function ComparePage() {
  const { products, compareList, toggleCompare, addToCart } = useMarketplace();
  const comparedProducts = compareList.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <StorefrontLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Side-by-Side Specs</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] mt-1">
              Product Comparison ({comparedProducts.length}/4)
            </h1>
          </div>
          <Link to="/products" className="px-4 py-2.5 rounded-xl bg-[#0A192F] text-white text-xs font-bold inline-flex items-center gap-1.5">
            Add More Products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {comparedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-soft max-w-xl mx-auto">
            <GitCompare className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h2 className="text-xl font-extrabold text-[#0A192F]">No products selected for comparison</h2>
            <p className="text-sm text-slate-500 mt-2">Click the compare icon on any product card to compare specifications side-by-side.</p>
            <Link to="/products" className="mt-5 inline-block px-6 py-3 rounded-xl electric-gradient text-white font-bold text-sm">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="p-5 w-48 text-xs font-bold uppercase tracking-wider text-slate-400 align-top">Feature</th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="p-5 align-top min-w-[220px]">
                      <div className="relative bg-slate-50 rounded-2xl p-4 mb-3 flex items-center justify-center h-40">
                        <button
                          onClick={() => toggleCompare(p.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-rose-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <img src={p.image} alt={p.name} className="h-full object-contain" />
                      </div>
                      <Link to={`/product/${p.id}`} className="font-extrabold text-[#0A192F] hover:text-blue-600 line-clamp-2">
                        {p.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 font-bold text-slate-600">Price</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 font-extrabold text-xl text-[#0A192F]">
                      ${p.price.toLocaleString()}
                      {p.originalPrice > p.price && (
                        <span className="ml-2 text-xs text-slate-400 line-through">${p.originalPrice.toLocaleString()}</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-600">Brand & Seller</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-slate-700 font-medium">{p.brand} • {p.sellerName}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-600">Customer Rating</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4">
                      <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {p.rating} ({p.reviewCount})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-600">Availability</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-emerald-600 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> In Stock ({p.stock})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-600">Delivery</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-slate-600">{p.deliveryText}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-600">Action</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-4">
                      <button
                        onClick={() => addToCart(p.id, 1)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#0A192F] hover:bg-blue-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}

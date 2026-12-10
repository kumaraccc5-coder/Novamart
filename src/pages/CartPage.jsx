import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import { useMarketplace } from '../context/MarketplaceContext';

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartOriginalTotal,
    couponDiscount,
    deliveryFee,
    cartTotal,
    appliedCoupon,
    coupons,
    updateCartQty,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useMarketplace();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (!res.ok) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  const totalSavings = Math.max(0, cartOriginalTotal - cartSubtotal) + couponDiscount;

  return (
    <StorefrontLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">NOVAMART Bag</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] mt-1">
            Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-soft max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0A192F]">Your shopping cart is empty</h2>
            <p className="text-sm text-slate-500 mt-2">
              Discover flagship electronics, smart gadgets, and verified deals across NOVAMART.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl electric-gradient text-white font-bold text-sm shadow-glow"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map(({ product, qty, variant }) => (
                <div
                  key={`${product.id}-${variant}`}
                  className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 shadow-soft"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="w-full sm:w-32 h-32 rounded-xl bg-slate-50 p-3 flex items-center justify-center shrink-0"
                  >
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold text-blue-600">{product.brand} • {product.sellerName}</p>
                        <Link
                          to={`/product/${product.id}`}
                          className="text-base sm:text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-slate-500 mt-1">Option: <span className="font-semibold text-slate-700">{variant}</span></p>
                        <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1.5">
                          <Truck className="w-3.5 h-3.5" /> {product.deliveryText}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(product.id, variant)}
                        aria-label="Remove item"
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-slate-100">
                      <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50">
                        <button
                          onClick={() => updateCartQty(product.id, variant, qty - 1)}
                          className="p-2 hover:bg-white rounded-l-xl text-slate-700"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-sm font-bold text-slate-900">{qty}</span>
                        <button
                          onClick={() => updateCartQty(product.id, variant, qty + 1)}
                          className="p-2 hover:bg-white rounded-r-xl text-slate-700"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-extrabold text-[#0A192F]">
                          ${(product.price * qty).toLocaleString()}
                        </p>
                        {product.originalPrice > product.price && (
                          <p className="text-xs text-slate-400 line-through">
                            ${(product.originalPrice * qty).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Summary Sidebar */}
            <aside className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-5 sticky top-36">
              <h2 className="text-lg font-extrabold text-[#0A192F]">Order Summary</h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                  Promo / Coupon Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try NOVA10 or TECH50"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-blue-600 text-white text-xs font-bold transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-xs text-rose-600 font-medium">{couponError}</p>}

                {/* Quick coupon pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {coupons.filter((c) => c.active).map((c) => (
                    <button
                      type="button"
                      key={c.code}
                      onClick={() => applyCoupon(c.code)}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </form>

              {appliedCoupon && (
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                  <div>
                    <span className="font-bold text-emerald-800">{appliedCoupon.code} applied</span>
                    <p className="text-emerald-600">{appliedCoupon.description}</p>
                  </div>
                  <button onClick={removeCoupon} className="text-emerald-700 hover:text-emerald-900">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Breakdown */}
              <div className="space-y-3 pt-3 border-t border-slate-100 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-semibold text-slate-900">${cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Marketplace + Coupon Savings</span>
                  <span className="font-bold">-${totalSavings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Express Delivery</span>
                  <span className="font-semibold text-emerald-600">
                    {deliveryFee === 0 ? 'FREE' : `$${deliveryFee}`}
                  </span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="font-extrabold text-slate-900 text-base">Total Amount</span>
                  <span className="text-2xl font-extrabold text-[#0A192F]">${cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full py-3.5 rounded-2xl electric-gradient text-white font-bold text-sm flex items-center justify-center gap-2 shadow-glow hover:opacity-95 transition-opacity"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>256-bit Encrypted • 30-Day Money-Back Guarantee</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}

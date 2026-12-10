import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Truck,
  MapPin,
  Store,
  CheckCircle2,
  GitCompare,
  ZoomIn,
  ChevronRight,
} from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import ProductCard from '../components/ui/ProductCard';
import { useMarketplace } from '../context/MarketplaceContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    sellers,
    selectedLocation,
    addToCart,
    wishlist,
    toggleWishlist,
    compareList,
    toggleCompare,
    recordView,
    addProductReview,
    currentUser,
  } = useMarketplace();

  const product = products.find((p) => p.id === id) || products[0];
  const seller = sellers.find((s) => s.id === product?.sellerId);

  const [activeImage, setActiveImage] = useState(product?.image);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || 'Standard');
  const [qty, setQty] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [pincode, setPincode] = useState(selectedLocation.zip);
  const [activeTab, setActiveTab] = useState('description');
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setSelectedVariant(product.variants?.[0] || 'Standard');
      recordView(product.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product?.id]);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.includes(product.id);
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand)).slice(0, 4);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(product.id, qty, selectedVariant);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.title.trim() || !reviewForm.comment.trim()) return;
    addProductReview(product.id, {
      user: currentUser?.name || 'Verified Buyer',
      rating: Number(reviewForm.rating),
      title: reviewForm.title,
      comment: reviewForm.comment,
    });
    setReviewForm({ rating: 5, title: '', comment: '' });
  };

  return (
    <StorefrontLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 flex-wrap">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-blue-600">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-slate-800 truncate">{product.name}</span>
        </nav>

        {/* Top Product Showcase Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-8 shadow-soft">
          {/* Image Gallery & Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => setZoomed(false)}
              onMouseMove={handleMouseMove}
              className="relative aspect-[4/3] rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center p-6 cursor-zoom-in"
            >
              <img
                src={activeImage}
                alt={product.name}
                style={
                  zoomed
                    ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`, transform: 'scale(1.85)' }
                    : undefined
                }
                className="w-full h-full object-contain transition-transform duration-200"
              />
              <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200 text-xs font-semibold text-slate-600 inline-flex items-center gap-1.5 pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5 text-blue-600" /> Hover to zoom
              </div>
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A192F] text-white text-xs font-bold">
                  Save {product.discount}%
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 h-20 rounded-xl bg-slate-50 border-2 p-2 shrink-0 transition-all ${
                    activeImage === imgUrl ? 'border-blue-600 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <img src={imgUrl} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column Details */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <Link
                  to={`/products?brand=${encodeURIComponent(product.brand)}`}
                  className="text-xs font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full"
                >
                  {product.brand}
                </Link>
                <span className="text-xs font-medium text-slate-400">SKU: {product.sku}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] leading-tight">
                {product.name}
              </h1>

              {/* Rating + Stock */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-slate-500 font-medium">
                  {product.reviewCount.toLocaleString()} Ratings • {product.soldCount.toLocaleString()}+ Sold
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-bold text-xs px-2.5 py-1 rounded-full ${
                    product.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </span>
              </div>

              {/* Price Box */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#0A192F]">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-lg text-slate-400 line-through">
                        ${product.originalPrice.toLocaleString()}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-extrabold">
                        You save ${(product.originalPrice - product.price).toLocaleString()} ({product.discount}%)
                      </span>
                    </>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">Inclusive of marketplace buyer protection • 0% EMI available</p>
              </div>

              {/* Variants */}
              {product.variants?.length > 0 && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Configuration / Finish: <span className="text-slate-900">{selectedVariant}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant}
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          selectedVariant === variant
                            ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Delivery Estimator */}
              <div className="p-4 rounded-2xl border border-slate-200/80 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>{product.deliveryText}</span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">ETA: {selectedLocation.deliveryEta}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter ZIP code"
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold w-32 focus:outline-none focus:border-blue-500"
                  />
                  <span className="text-xs text-slate-500">Delivering to {selectedLocation.city}, {selectedLocation.state}</span>
                </div>
              </div>

              {/* Seller Info Card */}
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0A192F] text-white flex items-center justify-center font-bold">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-slate-900">{product.sellerName}</span>
                      <ShieldCheck className="w-4 h-4 text-blue-600" />
                    </div>
                    <p className="text-xs text-slate-500">
                      {seller ? `${seller.rating} ★ Seller Rating • Replies ${seller.responseTime}` : 'Verified NOVAMART Storefront'}
                    </p>
                  </div>
                </div>
                <Link
                  to={`/seller/${product.sellerId}`}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-bold text-slate-800 shrink-0"
                >
                  Visit Store
                </Link>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-xl bg-white">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-3 font-bold text-slate-700 hover:bg-slate-50 rounded-l-xl"
                  >
                    -
                  </button>
                  <span className="px-4 font-bold text-sm text-slate-900">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3.5 py-3 font-bold text-slate-700 hover:bg-slate-50 rounded-r-xl"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product.id, qty, selectedVariant)}
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#0A192F] hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-3.5 px-5 rounded-xl electric-gradient text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-glow hover:opacity-95 transition-opacity"
                >
                  <Zap className="w-4 h-4" /> Buy Now
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors ${
                    isWishlisted
                      ? 'bg-rose-50 border-rose-200 text-rose-600'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                </button>
                <button
                  onClick={() => toggleCompare(product.id)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors ${
                    isCompared
                      ? 'bg-blue-50 border-blue-200 text-blue-600'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <GitCompare className="w-4 h-4" />
                  {isCompared ? 'Added to Compare' : 'Compare Product'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Description / Specs / Reviews Tabs */}
        <div className="mt-8 bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-soft">
          <div className="flex border-b border-slate-200 overflow-x-auto">
            {[
              { id: 'description', label: 'Product Overview' },
              { id: 'specs', label: 'Technical Specifications' },
              { id: 'reviews', label: `Customer Reviews (${product.reviews?.length || 0})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50/30'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'description' && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-extrabold text-[#0A192F] mb-3">About this product</h3>
                  <p className="text-slate-600 leading-relaxed">{product.description}</p>
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0A192F] mb-3">Key Highlights</h3>
                  <ul className="space-y-2.5">
                    {(product.highlights || []).map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-3xl">
                <h3 className="text-lg font-extrabold text-[#0A192F] mb-4">Technical Specifications</h3>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                  {Object.entries(product.specs || {}).map(([key, val]) => (
                    <div key={key} className="grid grid-cols-3 px-4 py-3 text-sm odd:bg-slate-50/70">
                      <span className="font-bold text-slate-700">{key}</span>
                      <span className="col-span-2 text-slate-600">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-lg font-extrabold text-[#0A192F]">Verified Buyer Reviews</h3>
                  {product.reviews && product.reviews.length > 0 ? (
                    product.reviews.map((rev) => (
                      <div key={rev.id} className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900">{rev.user}</span>
                            {rev.verified && (
                              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                Verified Purchase
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-slate-400">{rev.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <p className="font-bold text-sm text-slate-900">{rev.title}</p>
                        <p className="text-sm text-slate-600">{rev.comment}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">No written reviews yet. Be the first to review this product!</p>
                  )}
                </div>

                <form onSubmit={handleReviewSubmit} className="lg:col-span-5 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 h-fit">
                  <h4 className="font-extrabold text-slate-900">Write a Review</h4>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Rating</label>
                    <select
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold"
                    >
                      <option value={5}>5 Stars — Outstanding</option>
                      <option value={4}>4 Stars — Very Good</option>
                      <option value={3}>3 Stars — Average</option>
                      <option value={2}>2 Stars — Fair</option>
                      <option value={1}>1 Star — Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Headline</label>
                    <input
                      type="text"
                      required
                      value={reviewForm.title}
                      onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                      placeholder="Summarize your experience"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Review</label>
                    <textarea
                      rows="3"
                      required
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      placeholder="What stood out about quality, speed, or value?"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-[#0A192F] hover:bg-blue-600 text-white font-bold text-sm transition-colors">
                    Submit Review
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold text-[#0A192F] mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </StorefrontLayout>
  );
}

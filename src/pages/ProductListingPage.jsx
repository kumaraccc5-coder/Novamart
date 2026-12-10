import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import ProductCard from '../components/ui/ProductCard';
import { BRANDS } from '../data/marketplaceData';
import { useMarketplace } from '../context/MarketplaceContext';

const ITEMS_PER_PAGE = 8;

export default function ProductListingPage() {
  const { products, categories } = useMarketplace();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'All';
  const initialBrand = searchParams.get('brand') ? [searchParams.get('brand')] : [];
  const initialSort = searchParams.get('sort') || 'popular';
  const initialQuery = searchParams.get('q') || '';
  const initialDiscount = Number(searchParams.get('discount') || 0);

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedBrands, setSelectedBrands] = useState(initialBrand);
  const [maxPrice, setMaxPrice] = useState(2500);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minDiscount, setMinDiscount] = useState(initialDiscount);
  const [sortBy, setSortBy] = useState(initialSort);
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSelectedBrands(searchParams.get('brand') ? [searchParams.get('brand')] : []);
    setSortBy(searchParams.get('sort') || 'popular');
    setMinDiscount(Number(searchParams.get('discount') || 0));
    setPage(1);
  }, [searchParams]);

  const queryText = searchParams.get('q') || initialQuery;

  const toggleBrand = (brandName) => {
    setPage(1);
    setSelectedBrands((prev) =>
      prev.includes(brandName) ? prev.filter((b) => b !== brandName) : [...prev, brandName]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedBrands([]);
    setMaxPrice(2500);
    setMinRating(0);
    setInStockOnly(false);
    setMinDiscount(0);
    setSortBy('popular');
    setPage(1);
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (inStockOnly && p.stock <= 0) return false;
      if (p.discount < minDiscount) return false;
      if (queryText.trim()) {
        const q = queryText.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'newest') list = [...list].sort((a, b) => (b.id > a.id ? 1 : -1));
    else list = [...list].sort((a, b) => b.soldCount - a.soldCount);

    return list;
  }, [products, selectedCategory, selectedBrands, maxPrice, minRating, inStockOnly, minDiscount, queryText, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = filteredProducts.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-slate-900 text-base">Filters</h3>
        <button
          onClick={resetFilters}
          className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Category</h4>
        <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
          <button
            onClick={() => {
              setSelectedCategory('All');
              setPage(1);
            }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              selectedCategory === 'All' ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.name);
                setPage(1);
              }}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                selectedCategory === cat.name ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-xs text-slate-400">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Max Price</h4>
          <span className="text-sm font-extrabold text-[#0A192F]">${maxPrice.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="100"
          max="2500"
          step="50"
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setPage(1);
          }}
          className="w-full accent-blue-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>$100</span>
          <span>$1,250</span>
          <span>$2,500+</span>
        </div>
      </div>

      {/* Brand Filters */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Brand</h4>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label key={brand.name} className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-700">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand.name)}
                onChange={() => toggleBrand(brand.name)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>{brand.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Customer Rating</h4>
        <div className="space-y-1.5">
          {[4.8, 4.5, 4.0, 0].map((r) => (
            <button
              key={r}
              onClick={() => {
                setMinRating(r);
                setPage(1);
              }}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center gap-2 transition-colors ${
                minRating === r ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {r > 0 ? (
                <>
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{r}+ Stars & up</span>
                </>
              ) : (
                <span>All Ratings</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Discount Filter */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Discount</h4>
        <div className="flex flex-wrap gap-2">
          {[0, 10, 15, 20, 25].map((d) => (
            <button
              key={d}
              onClick={() => {
                setMinDiscount(d);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                minDiscount === d
                  ? 'bg-[#0A192F] text-white border-[#0A192F]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}
            >
              {d === 0 ? 'Any' : `${d}%+ Off`}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Availability</h4>
        <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-700">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setPage(1);
            }}
            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>In Stock & Ready to Ship</span>
        </label>
      </div>
    </div>
  );

  return (
    <StorefrontLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">NOVAMART Catalog</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] mt-1">
              {queryText ? `Search: "${queryText}"` : selectedCategory === 'All' ? 'All Marketplace Products' : selectedCategory}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Showing {filteredProducts.length} verified products
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>

            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2">
              <span className="text-xs font-semibold text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="popular">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>

            <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid View"
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-[#0A192F] text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List View"
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-[#0A192F] text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 p-5 sticky top-36 shadow-soft">
            <FilterPanel />
          </aside>

          {/* Product Results */}
          <div className="lg:col-span-9">
            {paginatedProducts.length > 0 ? (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                      : 'space-y-4'
                  }
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} layout={viewMode} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
                  <p className="text-sm text-slate-500">
                    Page <span className="font-bold text-slate-900">{page}</span> of{' '}
                    <span className="font-bold text-slate-900">{totalPages}</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 inline-flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                      <button
                        key={num}
                        onClick={() => setPage(num)}
                        className={`w-9 h-9 rounded-xl text-sm font-bold transition-colors ${
                          page === num
                            ? 'bg-[#0A192F] text-white'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 inline-flex items-center gap-1"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
                <p className="text-xl font-extrabold text-slate-900">No matching products found</p>
                <p className="text-sm text-slate-500 mt-2">
                  Try widening your price range or clearing active brand filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 px-6 py-2.5 rounded-xl electric-gradient text-white font-bold text-sm"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-sm flex justify-end lg:hidden">
          <div className="w-80 max-w-full bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <span className="font-extrabold text-lg text-[#0A192F]">Filter Products</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="p-2 rounded-xl hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-3 rounded-xl electric-gradient text-white font-bold text-sm"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </StorefrontLayout>
  );
}

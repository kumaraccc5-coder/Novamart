import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Search,
  User,
  Heart,
  ShoppingCart,
  Store,
  ChevronDown,
  Bell,
  GitCompare,
  ShieldCheck,
  LayoutDashboard,
  LogIn,
  Menu,
  X,
  Truck,
} from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import CategoryIcon from '../ui/CategoryIcon';
import { LOCATIONS } from '../../data/marketplaceData';
import { useMarketplace } from '../../context/MarketplaceContext';

export default function Navbar() {
  const {
    categories,
    products,
    selectedLocation,
    setSelectedLocation,
    cartCount,
    wishlist,
    compareList,
    notifications,
    markAllNotificationsRead,
    currentUser,
    setCurrentUser,
  } = useMarketplace();

  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('All');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showLocationMenu, setShowLocationMenu] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const suggestions = searchQuery.trim()
    ? products
        .filter((p) => {
          const matchesCat = searchCategory === 'All' || p.category === searchCategory;
          const q = searchQuery.toLowerCase();
          return (
            matchesCat &&
            (p.name.toLowerCase().includes(q) ||
              p.brand.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q))
          );
        })
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchCategory !== 'All') params.set('category', searchCategory);
    navigate(`/products?${params.toString()}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 glass-nav">
      {/* Top Marketplace Utility Bar */}
      <div className="bg-[#0A192F] text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 text-blue-300 font-medium">
              <Truck className="w-3.5 h-3.5" />
              Free Express Shipping on orders $100+
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <Link to="/track-order" className="hidden md:inline hover:text-white transition-colors">
              Track Order
            </Link>
            <Link to="/support" className="hidden md:inline hover:text-white transition-colors">
              24/7 Support
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link to="/seller-dashboard" className="hover:text-white font-medium inline-flex items-center gap-1 transition-colors">
              <Store className="w-3.5 h-3.5 text-blue-400" />
              <span>Seller Hub</span>
            </Link>
            <span className="text-slate-600">|</span>
            <Link to="/admin-dashboard" className="hover:text-white font-medium inline-flex items-center gap-1 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Admin Console</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3 lg:gap-5">
        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Logo */}
        <BrandLogo />

        {/* Location Selector (Desktop/Laptop) */}
        <div className="relative hidden xl:block">
          <button
            onClick={() => setShowLocationMenu(!showLocationMenu)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-100/80 transition-colors text-left"
          >
            <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
            <div className="leading-tight">
              <span className="block text-[10px] text-slate-500 font-medium">Deliver to</span>
              <span className="block text-xs font-bold text-slate-900">
                {selectedLocation.city}, {selectedLocation.zip}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showLocationMenu && (
            <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-elevated border border-slate-200 p-2 z-50">
              <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Select Delivery Location
              </p>
              {LOCATIONS.map((loc) => (
                <button
                  key={loc.zip}
                  onClick={() => {
                    setSelectedLocation(loc);
                    setShowLocationMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between transition-colors ${
                    selectedLocation.zip === loc.zip
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span>
                    {loc.city}, {loc.state} {loc.zip}
                  </span>
                  <span className="text-[11px] text-emerald-600 font-medium">{loc.deliveryEta}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Large Search Bar with Category Selector & Live Suggestions */}
        <div ref={searchRef} className="relative flex-1 hidden md:block">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center bg-slate-100/90 hover:bg-slate-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500 border border-slate-200/80 rounded-2xl transition-all overflow-hidden"
          >
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              aria-label="Search Category"
              className="bg-transparent pl-4 pr-2 py-2.5 text-xs font-semibold text-slate-700 border-r border-slate-200 focus:outline-none cursor-pointer max-w-[140px]"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search laptops, flagship phones, audio gear, brands..."
              className="flex-1 bg-transparent px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />

            <button
              type="submit"
              className="m-1 px-4 py-2 rounded-xl electric-gradient text-white font-semibold text-sm inline-flex items-center gap-1.5 hover:opacity-95 transition-opacity"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline">Search</span>
            </button>
          </form>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-elevated border border-slate-200 overflow-hidden z-50">
              {suggestions.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setShowSuggestions(false);
                        navigate(`/product/${item.id}`);
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-slate-50 text-left transition-colors"
                    >
                      <img src={item.image} alt={item.name} className="w-10 h-10 object-contain rounded-lg bg-slate-50 p-1" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.brand} • {item.category}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-blue-600">${item.price.toLocaleString()}</span>
                    </button>
                  ))}
                  <button
                    onClick={handleSearchSubmit}
                    className="w-full px-4 py-2.5 text-xs font-bold text-blue-600 bg-blue-50/50 hover:bg-blue-50 text-center"
                  >
                    View all search results for "{searchQuery}"
                  </button>
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-slate-500">
                  No direct matches for "{searchQuery}". Press Enter to search all listings.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 ml-auto md:ml-0">
          {/* Compare Shortcut */}
          <Link
            to="/compare"
            title="Compare Products"
            className="hidden sm:inline-flex relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors"
          >
            <GitCompare className="w-5 h-5" />
            {compareList.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                {compareList.length}
              </span>
            )}
          </Link>

          {/* Notifications */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowAccountMenu(false);
              }}
              aria-label="Notifications"
              className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-elevated border border-slate-200 overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">Notifications</span>
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                  {notifications.map((n) => (
                    <div key={n.id} className={`p-3.5 ${!n.read ? 'bg-blue-50/40' : ''}`}>
                      <p className="text-xs font-bold text-slate-900">{n.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Wishlist */}
          <Link
            to="/account?tab=wishlist"
            aria-label="Wishlist"
            className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Account & Login */}
          <div className="relative">
            <button
              onClick={() => {
                setShowAccountMenu(!showAccountMenu);
                setShowNotifMenu(false);
              }}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200 hover:border-blue-300 bg-white transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-[#0A192F] text-white text-xs font-bold flex items-center justify-center">
                {currentUser ? currentUser.avatar : <User className="w-4 h-4" />}
              </div>
              <div className="hidden lg:block text-left leading-tight">
                <span className="block text-[10px] text-slate-500">
                  {currentUser ? 'Hello,' : 'Welcome'}
                </span>
                <span className="block text-xs font-bold text-slate-900 max-w-[90px] truncate">
                  {currentUser ? currentUser.name.split(' ')[0] : 'Sign In'}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {showAccountMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-elevated border border-slate-200 p-2 z-50">
                {currentUser ? (
                  <div className="px-3 py-2.5 border-b border-slate-100 mb-1">
                    <p className="text-sm font-bold text-slate-900">{currentUser.name}</p>
                    <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
                  </div>
                ) : (
                  <div className="p-2 border-b border-slate-100 mb-1">
                    <Link
                      to="/auth/login"
                      onClick={() => setShowAccountMenu(false)}
                      className="w-full py-2 rounded-xl electric-gradient text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <LogIn className="w-3.5 h-3.5" /> Sign In / Register
                    </Link>
                  </div>
                )}

                <Link
                  to="/account"
                  onClick={() => setShowAccountMenu(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-50 font-medium"
                >
                  <User className="w-4 h-4 text-blue-600" /> Customer Dashboard
                </Link>
                <Link
                  to="/seller-dashboard"
                  onClick={() => setShowAccountMenu(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-50 font-medium"
                >
                  <Store className="w-4 h-4 text-blue-600" /> Seller Dashboard
                </Link>
                <Link
                  to="/admin-dashboard"
                  onClick={() => setShowAccountMenu(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-50 font-medium"
                >
                  <LayoutDashboard className="w-4 h-4 text-emerald-600" /> Admin Dashboard
                </Link>
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <Link
                    to="/auth/login"
                    onClick={() => setShowAccountMenu(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-600 hover:bg-slate-50"
                  >
                    Switch Account / Auth Flows
                  </Link>
                  {currentUser && (
                    <button
                      onClick={() => {
                        setCurrentUser(null);
                        setShowAccountMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-rose-600 hover:bg-rose-50 font-semibold"
                    >
                      Sign Out
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Become a Seller CTA */}
          <Link
            to="/auth/seller-register"
            className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A192F] hover:bg-blue-600 text-white text-xs font-bold transition-colors shadow-soft shrink-0"
          >
            <Store className="w-4 h-4" />
            Become a Seller
          </Link>
        </div>
      </div>

      {/* Mobile Compact Search Bar */}
      <div className="px-4 pb-3 md:hidden">
        <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-100 rounded-xl border border-slate-200 overflow-hidden">
          <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search NOVAMART products..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 focus:outline-none"
          />
          <button type="submit" className="px-3 py-2 text-xs font-bold text-blue-600">
            Go
          </button>
        </form>
      </div>

      {/* Category Navigation Bar */}
      <nav className="border-t border-slate-100 bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
          <Link
            to="/products"
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#0A192F] bg-slate-100 hover:bg-blue-50 hover:text-blue-600 whitespace-nowrap transition-colors"
          >
            All Products
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50/70 whitespace-nowrap transition-colors"
            >
              <CategoryIcon name={cat.icon} className="w-3.5 h-3.5 text-blue-600/80" />
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-elevated">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase">Quick Navigation</span>
            <span className="text-xs text-blue-600 font-semibold">{selectedLocation.city}, {selectedLocation.zip}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl bg-slate-50 text-sm font-semibold text-slate-800">
              Browse Catalog
            </Link>
            <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl bg-slate-50 text-sm font-semibold text-slate-800">
              My Account
            </Link>
            <Link to="/seller-dashboard" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl bg-blue-50 text-sm font-semibold text-blue-700">
              Seller Dashboard
            </Link>
            <Link to="/admin-dashboard" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl bg-emerald-50 text-sm font-semibold text-emerald-700">
              Admin Console
            </Link>
            <Link to="/auth/seller-register" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl bg-[#0A192F] text-sm font-semibold text-white col-span-2 text-center">
              Become a Seller
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

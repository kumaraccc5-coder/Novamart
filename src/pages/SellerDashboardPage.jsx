import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Boxes,
  ShoppingBag,
  RotateCcw,
  DollarSign,
  CreditCard,
  Star,
  Settings,
  LifeBuoy,
  TrendingUp,
  Store,
  Trash2,
  ArrowUpRight,
  Menu,
  X,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import StatusBadge from '../components/ui/StatusBadge';
import RevenueChart from '../components/ui/RevenueChart';
import { BRANDS } from '../data/marketplaceData';
import { useMarketplace } from '../context/MarketplaceContext';

const SELLER_CHART_DATA = [
  { label: 'Jun', value: 28400 },
  { label: 'Jul', value: 34200 },
  { label: 'Aug', value: 31900 },
  { label: 'Sep', value: 42800 },
  { label: 'Oct', value: 49500 },
  { label: 'Nov', value: 68200 },
  { label: 'Dec', value: 74900 },
];

const IMAGE_PRESETS = [
  { label: 'Smartphone Studio', url: '/images/prod-smartphone.jpg' },
  { label: 'Laptop Pro Studio', url: '/images/prod-laptop.svg' },
  { label: 'ANC Headphones', url: '/images/prod-headphones.jpg' },
  { label: 'Titanium Smartwatch', url: '/images/prod-smartwatch.jpg' },
  { label: 'Gaming Bundle', url: '/images/prod-gaming.jpg' },
  { label: '4K OLED Monitor', url: '/images/prod-monitor.jpg' },
  { label: 'Mirrorless Camera', url: '/images/prod-camera.svg' },
  { label: 'Espresso Machine', url: '/images/prod-appliance.svg' },
  { label: 'Leather Sneakers', url: '/images/prod-fashion.svg' },
];

export default function SellerDashboardPage() {
  const {
    products,
    sellers,
    orders,
    returns,
    categories,
    addProduct,
    updateProductStock,
    deleteProduct,
    updateOrderStatus,
    updateReturnStatus,
    showToast,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedSellerId, setSelectedSellerId] = useState('seller-1');
  const [productSearch, setProductSearch] = useState('');

  const activeSeller = sellers.find((s) => s.id === selectedSellerId) || sellers[0];
  const sellerProducts = products.filter((p) => p.sellerId === activeSeller.id);
  const sellerOrders = orders.filter(
    (o) => o.sellerId === activeSeller.id || o.items.some((i) => sellerProducts.some((p) => p.id === i.productId))
  );
  const pendingOrdersCount = sellerOrders.filter((o) => o.status === 'Pending' || o.status === 'Processing').length;
  const totalRevenue = activeSeller.revenue + sellerOrders.reduce((s, o) => s + o.total, 0);

  const [newProd, setNewProd] = useState({
    name: '',
    category: 'Electronics',
    brand: 'ApexTech',
    description: '',
    image: '/images/prod-smartphone.jpg',
    originalPrice: '',
    price: '',
    stock: '25',
    specKey: 'Warranty',
    specVal: '2 Years Official Coverage',
    shippingInfo: 'Free Express Delivery • Tomorrow',
  });

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'My Products', icon: Package },
    { id: 'add-product', label: 'Add New Product', icon: PlusCircle },
    { id: 'inventory', label: 'Manage Inventory', icon: Boxes },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'returns', label: 'Returns', icon: RotateCcw },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'settings', label: 'Store Settings', icon: Settings },
    { id: 'support', label: 'Support', icon: LifeBuoy },
  ];

  const handlePublishProduct = (e) => {
    e.preventDefault();
    addProduct({
      ...newProd,
      sellerId: activeSeller.id,
      sellerName: activeSeller.name,
      specs: { [newProd.specKey || 'Warranty']: newProd.specVal || '1 Year' },
    });
    setNewProd({
      name: '',
      category: 'Electronics',
      brand: 'ApexTech',
      description: '',
      image: '/images/prod-smartphone.jpg',
      originalPrice: '',
      price: '',
      stock: '25',
      specKey: 'Warranty',
      specVal: '2 Years Official Coverage',
      shippingInfo: 'Free Express Delivery • Tomorrow',
    });
    setActiveTab('products');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Sidebar Desktop + Mobile */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-68 bg-[#0A192F] text-slate-300 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <BrandLogo dark size="sm" />
            <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-blue-600/20 text-blue-300">
              Seller Central
            </span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Store Selector */}
        <div className="p-4 border-b border-slate-800">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Active Storefront
          </label>
          <select
            value={selectedSellerId}
            onChange={(e) => setSelectedSellerId(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 text-white text-xs font-bold rounded-xl px-3 py-2 focus:outline-none"
          >
            {sellers.filter((s) => s.status === 'approved').map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'electric-gradient text-white shadow-glow'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2 text-xs">
          <Link
            to={`/seller/${activeSeller.id}`}
            className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center justify-between"
          >
            <span>Public Store Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link to="/" className="block text-center text-slate-400 hover:text-white py-1">
            ← Back to NOVAMART Store
          </Link>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-[#0A192F]">{activeSeller.name}</h1>
                <ShieldCheck className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-xs text-slate-500">Commission Tier: {activeSeller.commissionRate}% • Rating {activeSeller.rating} ★</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab('add-product')}
              className="px-4 py-2 rounded-xl electric-gradient text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-soft"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Add Product</span>
            </button>
            <Link
              to="/admin-dashboard"
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Admin View
            </Link>
          </div>
        </header>

        <main className="p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <>
              {/* KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {[
                  { label: 'Total Revenue', val: `$${totalRevenue.toLocaleString()}`, delta: '+18.4% vs last mo', icon: DollarSign, color: 'bg-blue-50 text-blue-600' },
                  { label: 'Total Orders', val: activeSeller.totalOrders + sellerOrders.length, delta: '+12.1% this week', icon: ShoppingBag, color: 'bg-emerald-50 text-emerald-600' },
                  { label: 'Total Products', val: sellerProducts.length, delta: 'All listings active', icon: Package, color: 'bg-indigo-50 text-indigo-600' },
                  { label: 'Pending Orders', val: pendingOrdersCount, delta: 'Needs dispatch today', icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={kpi.label} className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-soft">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{kpi.label}</span>
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${kpi.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] mt-3">{kpi.val}</p>
                      <p className="text-xs font-semibold text-emerald-600 mt-1">{kpi.delta}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7">
                  <RevenueChart data={SELLER_CHART_DATA} title="Seller Sales Analytics" subtitle="Monthly gross merchandise volume" />
                </div>

                {/* Best Selling Products */}
                <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
                  <h3 className="text-base font-extrabold text-[#0A192F]">Best Selling Products</h3>
                  <div className="space-y-3">
                    {sellerProducts.slice(0, 4).map((p) => (
                      <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 transition-colors">
                        <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl bg-slate-50 object-contain p-1" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">{p.name}</p>
                          <p className="text-xs text-slate-500">{p.soldCount.toLocaleString()} units sold • {p.stock} left</p>
                        </div>
                        <span className="text-sm font-extrabold text-[#0A192F]">${p.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-extrabold text-[#0A192F]">Recent Orders</h3>
                  <button onClick={() => setActiveTab('orders')} className="text-xs font-bold text-blue-600 hover:underline">
                    Manage All Orders
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                      <tr>
                        <th className="py-3 pr-4">Order ID</th>
                        <th className="py-3 pr-4">Customer</th>
                        <th className="py-3 pr-4">Date</th>
                        <th className="py-3 pr-4">Amount</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sellerOrders.map((o) => (
                        <tr key={o.id}>
                          <td className="py-3.5 pr-4 font-bold text-[#0A192F]">{o.id}</td>
                          <td className="py-3.5 pr-4 text-slate-700">{o.customerName}</td>
                          <td className="py-3.5 pr-4 text-slate-500">{o.date}</td>
                          <td className="py-3.5 pr-4 font-bold">${o.total.toLocaleString()}</td>
                          <td className="py-3.5"><StatusBadge status={o.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'products' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-xl font-extrabold text-[#0A192F]">My Products ({sellerProducts.length})</h2>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Filter listings..."
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                  <button
                    onClick={() => setActiveTab('add-product')}
                    className="px-4 py-2 rounded-xl electric-gradient text-white text-xs font-bold"
                  >
                    + New Product
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="py-3 pr-4">Product</th>
                      <th className="py-3 pr-4">Category</th>
                      <th className="py-3 pr-4">Price</th>
                      <th className="py-3 pr-4">Stock</th>
                      <th className="py-3 pr-4">Rating</th>
                      <th className="py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sellerProducts
                      .filter((p) => p.name.toLowerCase().includes(productSearch.toLowerCase()))
                      .map((p) => (
                        <tr key={p.id}>
                          <td className="py-3.5 pr-4">
                            <div className="flex items-center gap-3">
                              <img src={p.image} alt={p.name} className="w-11 h-11 rounded-xl bg-slate-50 object-contain p-1" />
                              <div>
                                <p className="font-bold text-slate-900">{p.name}</p>
                                <p className="text-xs text-slate-400">SKU: {p.sku}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 pr-4 text-slate-600">{p.category}</td>
                          <td className="py-3.5 pr-4 font-bold text-[#0A192F]">${p.price.toLocaleString()}</td>
                          <td className="py-3.5 pr-4">
                            <span className={`font-bold ${p.stock < 15 ? 'text-amber-600' : 'text-emerald-600'}`}>
                              {p.stock} units
                            </span>
                          </td>
                          <td className="py-3.5 pr-4 font-semibold">{p.rating} ★</td>
                          <td className="py-3.5">
                            <button
                              onClick={() => deleteProduct(p.id)}
                              className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'add-product' && (
            <form onSubmit={handlePublishProduct} className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-soft space-y-6 max-w-4xl">
              <div>
                <h2 className="text-xl font-extrabold text-[#0A192F]">Add New Product Listing</h2>
                <p className="text-xs text-slate-500 mt-1">Published products immediately appear in the live NOVAMART storefront.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Product Name</label>
                  <input
                    required
                    type="text"
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    placeholder="e.g. ApexStudio Pro Wireless Dock 120W"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Category</label>
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Brand</label>
                  <select
                    value={newProd.brand}
                    onChange={(e) => setNewProd({ ...newProd, brand: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {BRANDS.map((b) => (
                      <option key={b.name} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Product Description</label>
                  <textarea
                    required
                    rows="3"
                    value={newProd.description}
                    onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                    placeholder="Highlight build materials, technical capabilities, and buyer value..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Product Image Preset</label>
                  <select
                    value={newProd.image}
                    onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {IMAGE_PRESETS.map((img) => (
                      <option key={img.url} value={img.url}>{img.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Available Stock</label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={newProd.stock}
                    onChange={(e) => setNewProd({ ...newProd, stock: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Original Price ($)</label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={newProd.originalPrice}
                    onChange={(e) => setNewProd({ ...newProd, originalPrice: e.target.value })}
                    placeholder="499"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Selling Price ($)</label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                    placeholder="399"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Key Specification Label</label>
                  <input
                    type="text"
                    value={newProd.specKey}
                    onChange={(e) => setNewProd({ ...newProd, specKey: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Specification Value</label>
                  <input
                    type="text"
                    value={newProd.specVal}
                    onChange={(e) => setNewProd({ ...newProd, specVal: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Shipping Information</label>
                  <input
                    type="text"
                    value={newProd.shippingInfo}
                    onChange={(e) => setNewProd({ ...newProd, shippingInfo: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 rounded-2xl electric-gradient text-white font-bold text-sm shadow-glow inline-flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Publish Product to Marketplace
              </button>
            </form>
          )}

          {activeTab === 'inventory' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Manage Inventory</h2>
              <div className="divide-y divide-slate-100">
                {sellerProducts.map((p) => (
                  <div key={p.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl bg-slate-50 object-contain p-1" />
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{p.name}</p>
                        <p className="text-xs text-slate-500">SKU: {p.sku} • ${p.price}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateProductStock(p.id, p.stock - 5)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50"
                      >
                        -5
                      </button>
                      <span className="min-w-[80px] text-center font-extrabold text-sm text-[#0A192F]">
                        {p.stock} in stock
                      </span>
                      <button
                        onClick={() => updateProductStock(p.id, p.stock + 10)}
                        className="px-3 py-1.5 rounded-lg bg-[#0A192F] text-white text-xs font-bold hover:bg-blue-600"
                      >
                        +10 Restock
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Order Fulfillment</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="py-3 pr-4">Order ID</th>
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Total</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Update Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sellerOrders.map((o) => (
                      <tr key={o.id}>
                        <td className="py-3.5 pr-4 font-bold text-[#0A192F]">{o.id}</td>
                        <td className="py-3.5 pr-4">{o.customerName}</td>
                        <td className="py-3.5 pr-4 font-bold">${o.total.toLocaleString()}</td>
                        <td className="py-3.5 pr-4"><StatusBadge status={o.status} /></td>
                        <td className="py-3.5">
                          <select
                            value={o.status}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                            className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'returns' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Returns & Disputes</h2>
              <div className="space-y-3">
                {returns.map((r) => (
                  <div key={r.id} className="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#0A192F]">{r.id}</span>
                        <StatusBadge status={r.status} />
                      </div>
                      <p className="text-sm font-semibold text-slate-800 mt-1">{r.productName}</p>
                      <p className="text-xs text-slate-500">Customer: {r.customerName} • Reason: {r.reason}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateReturnStatus(r.id, 'Approved')}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                      >
                        Approve Return
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'earnings' && (
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-soft">
                <p className="text-xs font-bold uppercase text-slate-400">Gross Sales</p>
                <p className="text-3xl font-extrabold text-[#0A192F] mt-2">${totalRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-soft">
                <p className="text-xs font-bold uppercase text-slate-400">Marketplace Fee ({activeSeller.commissionRate}%)</p>
                <p className="text-3xl font-extrabold text-amber-600 mt-2">
                  -${Math.round((totalRevenue * activeSeller.commissionRate) / 100).toLocaleString()}
                </p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-soft">
                <p className="text-xs font-bold uppercase text-slate-400">Net Seller Earnings</p>
                <p className="text-3xl font-extrabold text-emerald-600 mt-2">
                  ${Math.round(totalRevenue * (1 - activeSeller.commissionRate / 100)).toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0A192F]">Payouts & Settlement</h2>
                  <p className="text-xs text-slate-500">Direct Deposit • Silicon Valley Commercial Bank •••• 8412</p>
                </div>
                <button
                  onClick={() => showToast('Instant payout request initiated!')}
                  className="px-4 py-2 rounded-xl electric-gradient text-white text-xs font-bold"
                >
                  Request Instant Payout
                </button>
              </div>
              <div className="divide-y divide-slate-100 text-sm">
                {[
                  { id: 'PAY-7741', date: 'Dec 07, 2026', amount: 18420, status: 'Paid' },
                  { id: 'PAY-7708', date: 'Nov 30, 2026', amount: 22190, status: 'Paid' },
                  { id: 'PAY-7682', date: 'Nov 23, 2026', amount: 16950, status: 'Paid' },
                ].map((p) => (
                  <div key={p.id} className="py-3.5 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-[#0A192F]">{p.id}</span>
                      <p className="text-xs text-slate-500">{p.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-slate-900">${p.amount.toLocaleString()}</span>
                      <StatusBadge status={p.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Customer Product Reviews</h2>
              {sellerProducts.flatMap((p) => (p.reviews || []).map((r) => ({ ...r, prodName: p.name }))).map((rev) => (
                <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <div className="flex justify-between">
                    <span className="font-bold text-sm text-blue-600">{rev.prodName}</span>
                    <span className="text-xs text-slate-400">{rev.date}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{rev.title} ({rev.rating} ★)</p>
                  <p className="text-sm text-slate-600">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4 max-w-2xl">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Store Settings</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Store Display Name</label>
                  <input type="text" defaultValue={activeSeller.name} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Store Description</label>
                  <textarea rows="3" defaultValue={activeSeller.description} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
                </div>
                <button
                  onClick={() => showToast('Store settings saved')}
                  className="px-5 py-2.5 rounded-xl bg-[#0A192F] text-white text-xs font-bold"
                >
                  Save Store Profile
                </button>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4 max-w-2xl">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Seller Partner Support</h2>
              <p className="text-sm text-slate-600">Need help with catalog sync, logistics, or payouts? Priority SLA is under 2 hours.</p>
              <textarea rows="3" placeholder="Describe your question..." className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm" />
              <button
                onClick={() => showToast('Support ticket submitted to Seller Relations')}
                className="px-5 py-2.5 rounded-xl electric-gradient text-white text-xs font-bold"
              >
                Send Message to Partner Support
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

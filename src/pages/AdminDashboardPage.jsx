import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  Grid,
  ShoppingBag,
  CreditCard,
  RotateCcw,
  Percent,
  Image as ImageIcon,
  Tag,
  LifeBuoy,
  BarChart3,
  CheckCircle2,
  XCircle,
  DollarSign,
  AlertCircle,
  Menu,
  X,
  Trash2,
} from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import StatusBadge from '../components/ui/StatusBadge';
import RevenueChart from '../components/ui/RevenueChart';
import { useMarketplace } from '../context/MarketplaceContext';

const ADMIN_GMV_DATA = [
  { label: 'Jun', value: 412000 },
  { label: 'Jul', value: 486000 },
  { label: 'Aug', value: 529000 },
  { label: 'Sep', value: 618000 },
  { label: 'Oct', value: 742000 },
  { label: 'Nov', value: 915000 },
  { label: 'Dec', value: 1048000 },
];

export default function AdminDashboardPage() {
  const {
    products,
    sellers,
    orders,
    customers,
    returns,
    categories,
    coupons,
    banners,
    tickets,
    approveSeller,
    rejectSeller,
    updateSellerCommission,
    toggleCustomerStatus,
    deleteProduct,
    addCategory,
    updateOrderStatus,
    updateReturnStatus,
    addCoupon,
    toggleCouponActive,
    addBanner,
    toggleBannerActive,
    resolveTicket,
    showToast,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [newCategory, setNewCategory] = useState('');
  const [newCoupon, setNewCoupon] = useState({ code: '', type: 'percent', value: 15, minOrder: 100, description: '' });
  const [newBanner, setNewBanner] = useState({ title: '', subtitle: '', badge: 'FLASH SALE', cta: 'Shop Now', placement: 'Homepage Hero' });

  const pendingSellers = sellers.filter((s) => s.status === 'pending');
  const totalRevenue = sellers.reduce((s, sel) => s + sel.revenue, 0) + orders.reduce((s, o) => s + o.total, 0);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'sellers', label: `Manage Sellers (${pendingSellers.length})`, icon: Store },
    { id: 'customers', label: 'Manage Customers', icon: Users },
    { id: 'products', label: 'Manage Products', icon: Package },
    { id: 'categories', label: 'Manage Categories', icon: Grid },
    { id: 'orders', label: 'Manage Orders', icon: ShoppingBag },
    { id: 'payments', label: 'Manage Payments', icon: CreditCard },
    { id: 'refunds', label: 'Manage Refunds', icon: RotateCcw },
    { id: 'commissions', label: 'Commissions', icon: Percent },
    { id: 'banners', label: 'Promotional Banners', icon: ImageIcon },
    { id: 'discounts', label: 'Discount Coupons', icon: Tag },
    { id: 'support', label: 'Customer Support', icon: LifeBuoy },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Admin Dark Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-68 bg-[#050D1A] text-slate-300 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <BrandLogo dark size="sm" />
            <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              Admin Command Center
            </span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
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
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2 text-xs">
          <Link to="/seller-dashboard" className="block py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-center">
            Switch to Seller Hub
          </Link>
          <Link to="/" className="block text-center text-slate-400 hover:text-white py-1">
            ← Back to NOVAMART Store
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl border border-slate-200">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#0A192F]">Marketplace Operations Console</h1>
              <p className="text-xs text-slate-500">Global Multi-Vendor Governance • Real-Time Controls</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {pendingSellers.length > 0 && (
              <button
                onClick={() => setActiveTab('sellers')}
                className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4" />
                {pendingSellers.length} Pending Sellers
              </button>
            )}
            <Link to="/" className="px-3.5 py-2 rounded-xl bg-[#0A192F] text-white text-xs font-bold">
              Live Storefront
            </Link>
          </div>
        </header>

        <main className="p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <>
              {/* 6 Key Platform KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {[
                  { label: 'Total Revenue', val: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-50 text-blue-600' },
                  { label: 'Total Customers', val: customers.length, icon: Users, color: 'bg-indigo-50 text-indigo-600' },
                  { label: 'Total Sellers', val: sellers.length, icon: Store, color: 'bg-sky-50 text-sky-600' },
                  { label: 'Total Products', val: products.length, icon: Package, color: 'bg-emerald-50 text-emerald-600' },
                  { label: 'Total Orders', val: orders.length + 5597, icon: ShoppingBag, color: 'bg-violet-50 text-violet-600' },
                  { label: 'Pending Sellers', val: pendingSellers.length, icon: AlertCircle, color: 'bg-amber-50 text-amber-600' },
                ].map((k) => {
                  const Icon = k.icon;
                  return (
                    <div key={k.label} className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-soft">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${k.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{k.label}</p>
                      <p className="text-xl font-extrabold text-[#0A192F] mt-1">{k.val}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7">
                  <RevenueChart data={ADMIN_GMV_DATA} title="Marketplace GMV Analytics" subtitle="Total platform volume across all vendors" />
                </div>

                {/* Pending Seller Approvals Queue */}
                <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-[#0A192F]">Pending Seller Approvals</h3>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700">
                      {pendingSellers.length} Waiting
                    </span>
                  </div>
                  {pendingSellers.length > 0 ? (
                    <div className="space-y-3">
                      {pendingSellers.map((s) => (
                        <div key={s.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-bold text-sm text-[#0A192F]">{s.name}</p>
                              <p className="text-xs text-slate-500">{s.owner} • {s.category} • {s.location}</p>
                            </div>
                            <StatusBadge status={s.status} />
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => approveSeller(s.id)}
                              className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => rejectSeller(s.id)}
                              className="flex-1 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" /> Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 py-6 text-center">All seller applications have been reviewed.</p>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'sellers' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Manage Sellers ({sellers.length})</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="py-3 pr-4">Storefront</th>
                      <th className="py-3 pr-4">Owner</th>
                      <th className="py-3 pr-4">Category</th>
                      <th className="py-3 pr-4">Revenue</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sellers.map((s) => (
                      <tr key={s.id}>
                        <td className="py-3.5 pr-4 font-bold text-[#0A192F]">{s.name}</td>
                        <td className="py-3.5 pr-4 text-slate-600">{s.owner}</td>
                        <td className="py-3.5 pr-4 text-slate-500">{s.category}</td>
                        <td className="py-3.5 pr-4 font-bold">${s.revenue.toLocaleString()}</td>
                        <td className="py-3.5 pr-4"><StatusBadge status={s.status} /></td>
                        <td className="py-3.5">
                          <div className="flex gap-2">
                            {s.status !== 'approved' && (
                              <button onClick={() => approveSeller(s.id)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                                Approve
                              </button>
                            )}
                            {s.status !== 'rejected' && (
                              <button onClick={() => rejectSeller(s.id)} className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-xs font-bold">
                                Reject
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Manage Customers ({customers.length})</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Location</th>
                      <th className="py-3 pr-4">Orders</th>
                      <th className="py-3 pr-4">Lifetime Spent</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customers.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3.5 pr-4">
                          <p className="font-bold text-[#0A192F]">{c.name}</p>
                          <p className="text-xs text-slate-400">{c.email}</p>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-600">{c.location}</td>
                        <td className="py-3.5 pr-4 font-bold">{c.orders}</td>
                        <td className="py-3.5 pr-4 font-bold">${c.spent.toLocaleString()}</td>
                        <td className="py-3.5 pr-4"><StatusBadge status={c.status} /></td>
                        <td className="py-3.5">
                          <button
                            onClick={() => toggleCustomerStatus(c.id)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50"
                          >
                            {c.status === 'Active' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">All Marketplace Products ({products.length})</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="py-3 pr-4">Product</th>
                      <th className="py-3 pr-4">Seller</th>
                      <th className="py-3 pr-4">Category</th>
                      <th className="py-3 pr-4">Price</th>
                      <th className="py-3 pr-4">Stock</th>
                      <th className="py-3">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 pr-4 font-bold text-[#0A192F]">{p.name}</td>
                        <td className="py-3 pr-4 text-slate-600">{p.sellerName}</td>
                        <td className="py-3 pr-4 text-slate-500">{p.category}</td>
                        <td className="py-3 pr-4 font-bold">${p.price}</td>
                        <td className="py-3 pr-4">{p.stock}</td>
                        <td className="py-3">
                          <button onClick={() => deleteProduct(p.id)} className="p-2 rounded-lg text-rose-500 hover:bg-rose-50">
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

          {activeTab === 'categories' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-5">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Manage Categories ({categories.length})</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCategory.trim()) return;
                  addCategory(newCategory.trim());
                  setNewCategory('');
                }}
                className="flex gap-3 max-w-md"
              >
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="New category name (e.g. Drones)"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <button type="submit" className="px-5 py-2.5 rounded-xl electric-gradient text-white text-xs font-bold">
                  Add Category
                </button>
              </form>

              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
                {categories.map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                    <span className="font-bold text-sm text-[#0A192F]">{c.name}</span>
                    <span className="text-xs text-slate-500">{c.count} items</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Platform Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="py-3 pr-4">Order ID</th>
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Seller</th>
                      <th className="py-3 pr-4">Total</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Override</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="py-3.5 pr-4 font-bold">{o.id}</td>
                        <td className="py-3.5 pr-4">{o.customerName}</td>
                        <td className="py-3.5 pr-4 text-slate-600">{o.sellerName}</td>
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

          {activeTab === 'payments' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Payments & Escrow Ledger</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-bold text-slate-400 uppercase">Escrow Balance</p>
                  <p className="text-2xl font-extrabold text-[#0A192F] mt-1">$148,920</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-bold text-slate-400 uppercase">Platform Commission Earned</p>
                  <p className="text-2xl font-extrabold text-emerald-600 mt-1">$98,450</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-bold text-slate-400 uppercase">Scheduled Seller Payouts</p>
                  <p className="text-2xl font-extrabold text-blue-600 mt-1">$50,470</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'refunds' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Manage Refunds & Returns</h2>
              <div className="space-y-3">
                {returns.map((r) => (
                  <div key={r.id} className="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#0A192F]">{r.id}</span>
                        <StatusBadge status={r.status} />
                      </div>
                      <p className="text-sm font-bold text-slate-800 mt-1">{r.productName} (${r.amount})</p>
                      <p className="text-xs text-slate-500">Customer: {r.customerName} • Seller: {r.sellerName} • {r.reason}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateReturnStatus(r.id, 'Refunded')}
                        className="px-4 py-2 rounded-xl electric-gradient text-white text-xs font-bold"
                      >
                        Issue Refund
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'commissions' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Commission Management</h2>
              <div className="divide-y divide-slate-100">
                {sellers.map((s) => (
                  <div key={s.id} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-sm text-[#0A192F]">{s.name}</p>
                      <p className="text-xs text-slate-500">{s.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-500">Rate (%):</span>
                      <input
                        type="number"
                        min="2"
                        max="30"
                        value={s.commissionRate}
                        onChange={(e) => updateSellerCommission(s.id, e.target.value)}
                        className="w-20 px-3 py-1.5 rounded-xl border border-slate-200 text-sm font-bold text-center"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'banners' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-6">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Promotional Banners</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addBanner(newBanner);
                  setNewBanner({ title: '', subtitle: '', badge: 'FLASH SALE', cta: 'Shop Now', placement: 'Homepage Hero' });
                }}
                className="grid sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <input
                  required
                  type="text"
                  placeholder="Banner Headline"
                  value={newBanner.title}
                  onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                />
                <input
                  required
                  type="text"
                  placeholder="Subtitle"
                  value={newBanner.subtitle}
                  onChange={(e) => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                />
                <button type="submit" className="px-4 py-2 rounded-xl electric-gradient text-white text-xs font-bold">
                  Publish Banner
                </button>
              </form>

              <div className="space-y-3">
                {banners.map((b) => (
                  <div key={b.id} className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700">{b.badge}</span>
                      <p className="font-bold text-slate-900 mt-1">{b.title}</p>
                      <p className="text-xs text-slate-500">{b.subtitle}</p>
                    </div>
                    <button
                      onClick={() => toggleBannerActive(b.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${
                        b.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {b.active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'discounts' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-6">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Discount & Coupon Management</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addCoupon({ ...newCoupon, value: Number(newCoupon.value), minOrder: Number(newCoupon.minOrder) });
                  setNewCoupon({ code: '', type: 'percent', value: 15, minOrder: 100, description: '' });
                }}
                className="grid sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <input
                  required
                  type="text"
                  placeholder="CODE (e.g. WINTER20)"
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm uppercase"
                />
                <input
                  required
                  type="number"
                  placeholder="Value (% or $)"
                  value={newCoupon.value}
                  onChange={(e) => setNewCoupon({ ...newCoupon, value: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                />
                <input
                  required
                  type="text"
                  placeholder="Description"
                  value={newCoupon.description}
                  onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                />
                <button type="submit" className="px-4 py-2 rounded-xl electric-gradient text-white text-xs font-bold">
                  Create Coupon
                </button>
              </form>

              <div className="divide-y divide-slate-100">
                {coupons.map((c) => (
                  <div key={c.code} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <span className="font-extrabold text-sm text-[#0A192F]">{c.code}</span>
                      <p className="text-xs text-slate-500">{c.description} • {c.uses} redemptions</p>
                    </div>
                    <button
                      onClick={() => toggleCouponActive(c.code)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${
                        c.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {c.active ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <h2 className="text-xl font-extrabold text-[#0A192F]">Customer & Seller Support Queue</h2>
              <div className="space-y-3">
                {tickets.map((t) => (
                  <div key={t.id} className="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#0A192F]">{t.id}</span>
                        <StatusBadge status={t.status} />
                        <span className="text-xs text-slate-400">Priority: {t.priority}</span>
                      </div>
                      <p className="font-semibold text-sm text-slate-900 mt-1">{t.subject}</p>
                      <p className="text-xs text-slate-500">{t.user} ({t.role}) • Updated {t.updated}</p>
                    </div>
                    {t.status !== 'Resolved' && (
                      <button
                        onClick={() => resolveTicket(t.id)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                      >
                        Mark Resolved
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-[#0A192F]">Reports & Marketplace Analytics</h2>
                <button
                  onClick={() => showToast('Exported Q4 Marketplace Analytics CSV')}
                  className="px-4 py-2 rounded-xl bg-[#0A192F] text-white text-xs font-bold"
                >
                  Export CSV Report
                </button>
              </div>
              <RevenueChart data={ADMIN_GMV_DATA} title="Annualized GMV Trend" subtitle="2026 Verified Platform Performance" />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

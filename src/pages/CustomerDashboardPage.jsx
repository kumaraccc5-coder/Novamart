import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  User,
  Package,
  Truck,
  Heart,
  MapPin,
  CreditCard,
  Star,
  Settings,
  LogOut,
  CheckCircle2,
  Plus,
  RotateCcw,
} from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import ProductCard from '../components/ui/ProductCard';
import StatusBadge from '../components/ui/StatusBadge';
import { useMarketplace } from '../context/MarketplaceContext';

export default function CustomerDashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    currentUser,
    setCurrentUser,
    orders,
    wishlist,
    products,
    addresses,
    addAddress,
    requestReturn,
    showToast,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [newAddress, setNewAddress] = useState({ label: '', street: '', city: '', state: '', zip: '' });
  const [returnModalOrder, setReturnModalOrder] = useState(null);
  const [returnReason, setReturnReason] = useState('Item does not match expectations');

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t) setActiveTab(t);
  }, [searchParams]);

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const myOrders = orders;
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const navItems = [
    { id: 'profile', label: 'Profile Information', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'track', label: 'Track Orders', icon: Truck },
    { id: 'wishlist', label: `Wishlist (${wishlistedProducts.length})`, icon: Heart },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
    { id: 'payments', label: 'Payment History', icon: CreditCard },
    { id: 'reviews', label: 'Reviews & Ratings', icon: Star },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.street) return;
    addAddress(newAddress);
    setNewAddress({ label: '', street: '', city: '', state: '', zip: '' });
  };

  const handleSubmitReturn = (e) => {
    e.preventDefault();
    if (!returnModalOrder) return;
    requestReturn(
      returnModalOrder.id,
      returnModalOrder.items[0]?.name || 'Order Item',
      returnModalOrder.total,
      returnReason
    );
    setReturnModalOrder(null);
  };

  return (
    <StorefrontLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Customer Portal</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] mt-1">
              Welcome back, {currentUser?.name || 'Alex Rivera'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/products" className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-blue-300">
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-3xl border border-slate-200/80 p-4 shadow-soft space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => switchTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#0A192F] text-white shadow-soft'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-sky-300' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              onClick={() => {
                setCurrentUser(null);
                showToast('Signed out successfully', 'info');
                navigate('/auth/login');
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors mt-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-soft space-y-6">
                <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                  <div className="w-16 h-16 rounded-2xl electric-gradient text-white text-xl font-extrabold flex items-center justify-center shadow-glow">
                    {currentUser?.avatar || 'AR'}
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0A192F]">{currentUser?.name || 'Alex Rivera'}</h2>
                    <p className="text-sm text-slate-500">{currentUser?.email || 'alex.rivera@novamart.com'}</p>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                      NOVAMART Plus Member
                    </span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <p className="text-xs font-bold text-slate-400 uppercase">Total Orders</p>
                    <p className="text-2xl font-extrabold text-[#0A192F] mt-1">{myOrders.length}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <p className="text-xs font-bold text-slate-400 uppercase">Saved Wishlist Items</p>
                    <p className="text-2xl font-extrabold text-[#0A192F] mt-1">{wishlistedProducts.length}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
                    <input type="text" defaultValue={currentUser?.name || 'Alex Rivera'} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number</label>
                    <input type="text" defaultValue={currentUser?.phone || '+1 (212) 555-0194'} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
                  </div>
                </div>
                <button
                  onClick={() => showToast('Profile updated')}
                  className="px-6 py-2.5 rounded-xl bg-[#0A192F] hover:bg-blue-600 text-white text-sm font-bold transition-colors"
                >
                  Save Profile Changes
                </button>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#0A192F]">My Orders</h2>
                {myOrders.map((order) => (
                  <div key={order.id} className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-soft space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-extrabold text-[#0A192F]">{order.id}</span>
                          <StatusBadge status={order.status} />
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Ordered on {order.date} • {order.eta}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-extrabold text-[#0A192F]">${order.total.toLocaleString()}</p>
                        <p className="text-xs text-slate-500">{order.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl bg-slate-50 object-contain p-1.5" />
                          <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900">{item.name}</p>
                            <p className="text-xs text-slate-500">Qty: {item.qty} • ${item.price.toLocaleString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      <button
                        onClick={() => switchTab('track')}
                        className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Truck className="w-3.5 h-3.5" /> Track Shipment
                      </button>
                      <button
                        onClick={() => setReturnModalOrder(order)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Request Return / Refund
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'track' && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#0A192F]">Live Order Tracking</h2>
                {myOrders.slice(0, 3).map((order) => (
                  <div key={order.id} className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <span className="font-extrabold text-[#0A192F] text-lg">{order.id}</span>
                        <p className="text-xs text-slate-500">{order.eta} • {order.address}</p>
                      </div>
                      <StatusBadge status={order.status} />
                    </div>

                    <div className="grid sm:grid-cols-4 gap-4">
                      {order.trackingSteps.map((step, i) => (
                        <div
                          key={i}
                          className={`p-3.5 rounded-2xl border ${
                            step.done ? 'bg-blue-50/70 border-blue-200' : 'bg-slate-50 border-slate-200/70 opacity-70'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle2 className={`w-4 h-4 ${step.done ? 'text-blue-600' : 'text-slate-400'}`} />
                            <span className="text-xs font-bold text-slate-900">{step.label}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 pl-6">{step.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-xl font-extrabold text-[#0A192F] mb-4">My Wishlist</h2>
                {wishlistedProducts.length > 0 ? (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {wishlistedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center">
                    <p className="font-bold text-slate-800">No items saved in your wishlist yet.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <h2 className="text-xl font-extrabold text-[#0A192F]">Saved Addresses</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
                      <span className="text-xs font-bold text-blue-600">{addr.label}</span>
                      <p className="font-bold text-slate-900 mt-1">{addr.street}</p>
                      <p className="text-sm text-slate-500">{addr.city}, {addr.state} {addr.zip}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddAddress} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-soft space-y-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-blue-600" /> Add New Address
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Label (e.g. Office)"
                      value={newAddress.label}
                      onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Street Address"
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="City"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="State"
                        value={newAddress.state}
                        onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="ZIP"
                        value={newAddress.zip}
                        onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                  </div>
                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#0A192F] text-white text-xs font-bold">
                    Save Address
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
                <h2 className="text-xl font-extrabold text-[#0A192F]">Payment History</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase text-slate-400 border-b border-slate-100">
                      <tr>
                        <th className="py-3 pr-4">Order ID</th>
                        <th className="py-3 pr-4">Date</th>
                        <th className="py-3 pr-4">Method</th>
                        <th className="py-3 pr-4">Amount</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {myOrders.map((o) => (
                        <tr key={o.id}>
                          <td className="py-3.5 pr-4 font-bold text-[#0A192F]">{o.id}</td>
                          <td className="py-3.5 pr-4 text-slate-500">{o.date}</td>
                          <td className="py-3.5 pr-4 text-slate-700">{o.paymentMethod}</td>
                          <td className="py-3.5 pr-4 font-bold">${o.total.toLocaleString()}</td>
                          <td className="py-3.5"><StatusBadge status={o.paymentStatus} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
                <h2 className="text-xl font-extrabold text-[#0A192F]">My Reviews & Ratings</h2>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">ApexPhone 16 Pro Titanium 256GB</span>
                    <span className="text-xs text-slate-400">2026-11-28</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">"Ridiculously fast and crisp screen. Delivered next morning."</p>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
                <h2 className="text-xl font-extrabold text-[#0A192F]">Account Settings</h2>
                <div className="space-y-3 max-w-lg">
                  <label className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 cursor-pointer">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Order & Delivery SMS Alerts</p>
                      <p className="text-xs text-slate-500">Real-time dispatch and courier updates</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                  </label>
                  <label className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 cursor-pointer">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Two-Factor Authentication (2FA)</p>
                      <p className="text-xs text-slate-500">Require OTP verification on new devices</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Return Modal */}
      {returnModalOrder && (
        <div className="fixed inset-0 z-[80] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSubmitReturn} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-[#0A192F]">Request Return — {returnModalOrder.id}</h3>
            <p className="text-xs text-slate-500">Select a reason for returning your item. Pickup is free within 30 days.</p>
            <select
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            >
              <option>Item does not match expectations</option>
              <option>Color / variant mismatch</option>
              <option>Defective or damaged on arrival</option>
              <option>Found a better deal</option>
            </select>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setReturnModalOrder(null)} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl electric-gradient text-white text-xs font-bold">
                Submit Return
              </button>
            </div>
          </form>
        </div>
      )}
    </StorefrontLayout>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Banknote,
  MapPin,
  CheckCircle2,
  Lock,
  ArrowRight,
  PackageCheck,
} from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import { useMarketplace } from '../context/MarketplaceContext';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    cart,
    cartSubtotal,
    couponDiscount,
    deliveryFee,
    cartTotal,
    addresses,
    currentUser,
    placeOrder,
  } = useMarketplace();

  const [customerInfo, setCustomerInfo] = useState({
    fullName: currentUser?.name || 'Alex Rivera',
    email: currentUser?.email || 'alex.rivera@novamart.com',
    phone: currentUser?.phone || '+1 (212) 555-0194',
  });

  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || 'custom');
  const [customAddress, setCustomAddress] = useState({
    street: addresses[0]?.street || '350 5th Ave, Apt 24B',
    city: addresses[0]?.city || 'New York',
    state: addresses[0]?.state || 'NY',
    zip: addresses[0]?.zip || '10001',
  });

  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card');
  const [upiId, setUpiId] = useState('alexrivera@okbank');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleSelectSavedAddress = (addr) => {
    setSelectedAddressId(addr.id);
    setCustomAddress({
      street: addr.street,
      city: addr.city,
      state: addr.state,
      zip: addr.zip,
    });
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const order = placeOrder({
      customerInfo,
      address: customAddress,
      paymentMethod:
        paymentMethod === 'UPI'
          ? `UPI (${upiId})`
          : paymentMethod === 'Credit / Debit Card'
          ? `Card (${cardNumber.slice(-4)})`
          : 'Cash on Delivery',
    });
    if (order) {
      setConfirmedOrder(order);
    }
  };

  if (confirmedOrder) {
    return (
      <StorefrontLayout>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center shadow-elevated space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <PackageCheck className="w-9 h-9" />
            </div>
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                Order Confirmed
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] mt-3">
                Thank you, {confirmedOrder.customerName}!
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Order ID <span className="font-bold text-slate-900">{confirmedOrder.id}</span> • {confirmedOrder.eta}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Method</span>
                <span className="font-bold text-slate-900">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery Address</span>
                <span className="font-semibold text-slate-800 text-right max-w-xs">{confirmedOrder.address}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="font-bold text-slate-900">Amount Charged</span>
                <span className="font-extrabold text-blue-600 text-lg">${confirmedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/track-order"
                className="flex-1 py-3.5 rounded-2xl electric-gradient text-white font-bold text-sm flex items-center justify-center gap-2 shadow-glow"
              >
                <span>Track Live Order</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="flex-1 py-3.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 font-bold text-sm text-slate-800 flex items-center justify-center"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </StorefrontLayout>
    );
  }

  if (cart.length === 0) {
    return (
      <StorefrontLayout>
        <div className="max-w-xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-[#0A192F]">Your cart is empty</h1>
          <p className="text-sm text-slate-500 mt-2">Add products before proceeding to checkout.</p>
          <button
            onClick={() => navigate('/products')}
            className="mt-5 px-6 py-3 rounded-xl electric-gradient text-white font-bold text-sm"
          >
            Browse Products
          </button>
        </div>
      </StorefrontLayout>
    );
  }

  return (
    <StorefrontLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Secure Checkout</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] mt-1">Complete Your Order</h1>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
            <Lock className="w-4 h-4" /> TLS 1.3 Encrypted Payment Gateway
          </div>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Checkout Form */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Customer Info */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#0A192F] text-white text-xs font-bold flex items-center justify-center">1</span>
                <h2 className="text-lg font-extrabold text-[#0A192F]">Customer Information</h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Full Name</label>
                  <input
                    required
                    type="text"
                    value={customerInfo.fullName}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Email Address</label>
                  <input
                    required
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* 2. Delivery Address */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#0A192F] text-white text-xs font-bold flex items-center justify-center">2</span>
                <h2 className="text-lg font-extrabold text-[#0A192F]">Delivery Address</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {addresses.map((addr) => (
                  <button
                    type="button"
                    key={addr.id}
                    onClick={() => handleSelectSavedAddress(addr)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      selectedAddressId === addr.id
                        ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-blue-600 inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {addr.label}
                      </span>
                      {selectedAddressId === addr.id && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                    </div>
                    <p className="text-sm font-bold text-slate-900">{addr.street}</p>
                    <p className="text-xs text-slate-500">{addr.city}, {addr.state} {addr.zip}</p>
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-4 gap-3 pt-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">Street Address</label>
                  <input
                    required
                    type="text"
                    value={customAddress.street}
                    onChange={(e) => {
                      setSelectedAddressId('custom');
                      setCustomAddress({ ...customAddress, street: e.target.value });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">City</label>
                  <input
                    required
                    type="text"
                    value={customAddress.city}
                    onChange={(e) => {
                      setSelectedAddressId('custom');
                      setCustomAddress({ ...customAddress, city: e.target.value });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ZIP Code</label>
                  <input
                    required
                    type="text"
                    value={customAddress.zip}
                    onChange={(e) => {
                      setSelectedAddressId('custom');
                      setCustomAddress({ ...customAddress, zip: e.target.value });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* 3. Payment Method */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#0A192F] text-white text-xs font-bold flex items-center justify-center">3</span>
                <h2 className="text-lg font-extrabold text-[#0A192F]">Payment Method</h2>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { id: 'UPI', label: 'UPI Instant Pay', sub: 'GPay, PhonePe, Paytm', icon: Smartphone },
                  { id: 'Credit / Debit Card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Amex', icon: CreditCard },
                  { id: 'Cash on Delivery', label: 'Cash on Delivery', sub: 'Pay at your doorstep', icon: Banknote },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        active
                          ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-2 ${active ? 'text-blue-600' : 'text-slate-500'}`} />
                      <p className="text-sm font-bold text-slate-900">{opt.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{opt.sub}</p>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'UPI' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Enter UPI ID</label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@upi"
                    className="w-full sm:w-80 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
              )}

              {paymentMethod === 'Credit / Debit Card' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Expiry</label>
                      <input type="text" defaultValue="09/29" required className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">CVV</label>
                      <input type="password" defaultValue="482" required className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm" />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'Cash on Delivery' && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 font-medium">
                  Pay via cash or doorstep UPI scanner when our express courier delivers your package.
                </div>
              )}
            </div>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-5 sticky top-36">
            <h2 className="text-lg font-extrabold text-[#0A192F]">Order Summary</h2>
            <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto pr-1">
              {cart.map(({ product, qty, variant }) => (
                <div key={`${product.id}-${variant}`} className="py-3 flex items-center gap-3">
                  <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl bg-slate-50 object-contain p-1" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{product.name}</p>
                    <p className="text-[11px] text-slate-500">Qty: {qty} • {variant}</p>
                  </div>
                  <span className="text-sm font-bold text-slate-900">${(product.price * qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">${cartSubtotal.toLocaleString()}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Discount</span>
                  <span className="font-bold">-${couponDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="font-semibold text-emerald-600">{deliveryFee === 0 ? 'FREE' : `$${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-slate-200">
                <span className="font-extrabold text-slate-900">Grand Total</span>
                <span className="text-2xl font-extrabold text-[#0A192F]">${cartTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl electric-gradient text-white font-bold text-sm flex items-center justify-center gap-2 shadow-glow hover:opacity-95 transition-opacity"
            >
              <span>Place Order • ${cartTotal.toLocaleString()}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Protected by NOVAMART Buyer Guarantee
            </p>
          </aside>
        </form>
      </div>
    </StorefrontLayout>
  );
}

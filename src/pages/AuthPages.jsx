import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Mail,
  Lock,
  User,
  Store,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import { useMarketplace } from '../context/MarketplaceContext';

export default function AuthPage({ mode: propMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { setCurrentUser, registerSeller, showToast } = useMarketplace();

  const derivedMode =
    propMode ||
    (location.pathname.includes('seller-register')
      ? 'seller-register'
      : location.pathname.includes('seller-login')
      ? 'seller-login'
      : location.pathname.includes('register')
      ? 'register'
      : location.pathname.includes('forgot-password')
      ? 'forgot'
      : location.pathname.includes('otp')
      ? 'otp'
      : 'login');

  const isSellerFlow = derivedMode === 'seller-login' || derivedMode === 'seller-register';

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    storeName: '',
    category: 'Electronics',
    city: 'New York, NY',
    otp: ['', '', '', '', '', ''],
  });

  const handleOtpChange = (index, val) => {
    if (val.length > 1) return;
    const next = [...form.otp];
    next[index] = val;
    setForm({ ...form, otp: next });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (derivedMode === 'login') {
      setCurrentUser({
        id: 'cust-1',
        name: form.name || 'Alex Rivera',
        email: form.email || 'alex.rivera@novamart.com',
        phone: '+1 (212) 555-0194',
        role: 'customer',
        avatar: 'AR',
      });
      showToast('Signed in to NOVAMART!');
      navigate('/account');
    } else if (derivedMode === 'register') {
      const displayName = form.name || 'New Shopper';
      setCurrentUser({
        id: `cust-${Date.now()}`,
        name: displayName,
        email: form.email,
        role: 'customer',
        avatar: displayName.slice(0, 2).toUpperCase(),
      });
      showToast('Account created! Verify OTP to activate.');
      navigate('/auth/otp');
    } else if (derivedMode === 'seller-login') {
      setCurrentUser({
        id: 'seller-1',
        name: 'Daniel Mercer',
        email: form.email || 'merchant@apextech.io',
        role: 'seller',
        avatar: 'AP',
        sellerId: 'seller-1',
      });
      showToast('Signed in to Seller Central');
      navigate('/seller-dashboard');
    } else if (derivedMode === 'seller-register') {
      registerSeller({
        storeName: form.storeName || 'Nova Studio Gear',
        ownerName: form.name || 'Store Owner',
        email: form.email || 'partner@novastudio.io',
        category: form.category,
        city: form.city,
      });
      navigate('/seller-dashboard');
    } else if (derivedMode === 'forgot') {
      showToast('6-digit OTP reset code sent to your email');
      navigate('/auth/otp');
    } else if (derivedMode === 'otp') {
      showToast('OTP verified successfully!');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#F8FAFC]">
      {/* Left Brand Panel */}
      <div
        className={`lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between text-white ${
          isSellerFlow
            ? 'bg-gradient-to-br from-[#050D1A] via-[#0A192F] to-[#1D3557]'
            : 'hero-gradient'
        }`}
      >
        <div>
          <BrandLogo dark subtitle />
          <div className="mt-12 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-sky-300">
              {isSellerFlow ? <Store className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
              {isSellerFlow ? 'NOVAMART Seller Central' : 'NOVAMART Customer Experience'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              {derivedMode === 'seller-register'
                ? 'Launch Your Multi-Vendor Storefront Today.'
                : derivedMode === 'seller-login'
                ? 'Manage Inventory, Orders & Payouts.'
                : 'Everything You Need. One Trusted Marketplace.'}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
              {isSellerFlow
                ? 'Join 1,200+ verified brands and independent electronics studios selling directly to high-intent shoppers.'
                : 'Access lightning-fast express checkout, real-time shipment tracking, wishlist sync, and verified buyer protection.'}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-8 border-t border-white/10 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{isSellerFlow ? 'Automated 48-hour payouts & analytics' : 'Free express shipping on orders $100+'}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{isSellerFlow ? 'Dedicated seller support & zero listing fees' : '30-day hassle-free returns across all sellers'}</span>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-6">
          {/* Quick Auth Flow Switcher */}
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 text-xs font-bold">
            <Link
              to="/auth/login"
              className={`flex-1 text-center py-2 px-2 rounded-xl transition-colors ${
                derivedMode === 'login' ? 'bg-white text-[#0A192F] shadow-sm' : 'text-slate-600'
              }`}
            >
              Customer Login
            </Link>
            <Link
              to="/auth/register"
              className={`flex-1 text-center py-2 px-2 rounded-xl transition-colors ${
                derivedMode === 'register' ? 'bg-white text-[#0A192F] shadow-sm' : 'text-slate-600'
              }`}
            >
              Sign Up
            </Link>
            <Link
              to="/auth/seller-login"
              className={`flex-1 text-center py-2 px-2 rounded-xl transition-colors ${
                derivedMode === 'seller-login' ? 'bg-[#0A192F] text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Seller Login
            </Link>
            <Link
              to="/auth/seller-register"
              className={`flex-1 text-center py-2 px-2 rounded-xl transition-colors ${
                derivedMode === 'seller-register' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Sell Here
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-8 shadow-elevated space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0A192F]">
                {derivedMode === 'login' && 'Customer Sign In'}
                {derivedMode === 'register' && 'Create Customer Account'}
                {derivedMode === 'seller-login' && 'Seller Partner Sign In'}
                {derivedMode === 'seller-register' && 'Register Your Seller Store'}
                {derivedMode === 'forgot' && 'Reset Password'}
                {derivedMode === 'otp' && 'OTP Verification'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {derivedMode === 'otp'
                  ? 'Enter the 6-digit verification code sent to your email.'
                  : derivedMode === 'forgot'
                  ? 'Enter your registered email to receive a one-time code.'
                  : 'Enter your credentials below to continue.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {(derivedMode === 'register' || derivedMode === 'seller-register') && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              {derivedMode === 'seller-register' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Store / Business Name</label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        required
                        type="text"
                        value={form.storeName}
                        onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                        placeholder="Quantum Audio Labs"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">Primary Category</label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                      >
                        <option>Electronics</option>
                        <option>Mobiles</option>
                        <option>Laptops</option>
                        <option>Gaming</option>
                        <option>Fashion</option>
                        <option>Home Appliances</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">City & State</label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                  </div>
                </>
              )}

              {derivedMode !== 'otp' && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder={isSellerFlow ? 'merchant@store.com' : 'alex@novamart.com'}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              {derivedMode !== 'forgot' && derivedMode !== 'otp' && (
                <div>
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-600">Password</label>
                    <Link to="/auth/forgot-password" className="text-xs font-bold text-blue-600 hover:underline">
                      Forgot Password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              {derivedMode === 'otp' && (
                <div className="py-2">
                  <div className="flex items-center justify-center gap-2.5">
                    {form.otp.map((digit, idx) => (
                      <input
                        key={idx}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        placeholder="•"
                        className="w-11 h-12 rounded-xl border-2 border-slate-200 focus:border-blue-600 text-center text-lg font-extrabold text-[#0A192F] focus:outline-none"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-center text-slate-500 mt-3 flex items-center justify-center gap-1">
                    <KeyRound className="w-3.5 h-3.5 text-blue-600" /> Demo code: enter any 6 digits
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl electric-gradient text-white font-bold text-sm flex items-center justify-center gap-2 shadow-glow hover:opacity-95 transition-opacity"
              >
                <span>
                  {derivedMode === 'login' && 'Sign In to NOVAMART'}
                  {derivedMode === 'register' && 'Create Account & Verify OTP'}
                  {derivedMode === 'seller-login' && 'Enter Seller Central'}
                  {derivedMode === 'seller-register' && 'Submit Seller Application'}
                  {derivedMode === 'forgot' && 'Send Verification OTP'}
                  {derivedMode === 'otp' && 'Verify & Continue'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <Link to="/" className="hover:text-blue-600 font-semibold">
                ← Back to Storefront
              </Link>
              <Link to="/auth/otp" className="hover:text-blue-600 font-semibold">
                Verify via OTP
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

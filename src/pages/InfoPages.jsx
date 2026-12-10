import React, { useState } from 'react';
import { Headphones, Mail, MapPin, Phone, ShieldCheck, FileText, CheckCircle2, Send } from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import { useMarketplace } from '../context/MarketplaceContext';

export function SupportPage() {
  const { showToast } = useMarketplace();
  const [topic, setTopic] = useState('Order & Delivery');
  const [message, setMessage] = useState('');

  return (
    <StorefrontLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="rounded-3xl hero-gradient text-white p-8 sm:p-10 text-center space-y-3">
          <Headphones className="w-10 h-10 text-sky-300 mx-auto" />
          <h1 className="text-3xl font-extrabold">NOVAMART Customer Support</h1>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            24/7 assistance for orders, returns, warranties, and seller partnerships.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            { title: 'Orders & Express Shipping', desc: 'Track packages, update delivery slots, or report missing items.' },
            { title: '30-Day Instant Returns', desc: 'Generate prepaid return labels and track automated refunds.' },
            { title: 'Warranty & Authenticity', desc: 'Claim manufacturer warranty or NOVAMART Buyer Protection.' },
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
              <h3 className="font-extrabold text-[#0A192F]">{card.title}</h3>
              <p className="text-sm text-slate-600 mt-2">{card.desc}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast('Support ticket created! Ticket #TKT-904');
            setMessage('');
          }}
          className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-soft space-y-4"
        >
          <h2 className="text-xl font-extrabold text-[#0A192F]">Submit a Support Request</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white font-semibold"
            >
              <option>Order & Delivery</option>
              <option>Returns & Refunds</option>
              <option>Payment & Billing</option>
              <option>Seller Account Inquiry</option>
            </select>
            <input type="text" placeholder="Order ID (optional)" className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
          </div>
          <textarea
            required
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe how our concierge team can help..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
          />
          <button type="submit" className="px-6 py-3 rounded-xl electric-gradient text-white text-sm font-bold inline-flex items-center gap-2">
            <Send className="w-4 h-4" /> Submit Request
          </button>
        </form>
      </div>
    </StorefrontLayout>
  );
}

export function AboutPage() {
  return (
    <StorefrontLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-soft space-y-5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">About NOVAMART</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A192F]">
            Everything You Need. One Trusted Marketplace.
          </h1>
          <p className="text-slate-600 leading-relaxed">
            Founded with a mission to unite architectural product quality, transparent multi-vendor commerce, and effortless next-day logistics, NOVAMART empowers independent tech studios, flagship brands, and discerning shoppers on a single modern platform.
          </p>
          <div className="grid sm:grid-cols-3 gap-5 pt-4">
            {[
              { stat: '1,200+', label: 'Verified Global Sellers' },
              { stat: '50,000+', label: 'Curated SKUs Shipped' },
              { stat: '99.4%', label: 'On-Time Express Delivery' },
            ].map((s) => (
              <div key={s.label} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <p className="text-2xl font-extrabold text-blue-600">{s.stat}</p>
                <p className="text-xs font-bold text-slate-600 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StorefrontLayout>
  );
}

export function ContactPage() {
  const { showToast } = useMarketplace();
  return (
    <StorefrontLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-5">
          <h1 className="text-3xl font-extrabold text-[#0A192F]">Contact Us</h1>
          <p className="text-sm text-slate-600">Have questions about enterprise partnerships, press, or marketplace operations?</p>
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-600" /> <span>concierge@novamart.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-600" /> <span>+1 (800) 555-NOVA</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-blue-600" /> <span>350 5th Ave, Suite 4200, New York, NY</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast('Message received! We will reply within 1 business day.');
          }}
          className="md:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-soft space-y-4"
        >
          <input required type="text" placeholder="Your Name" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
          <input required type="email" placeholder="Email Address" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
          <textarea required rows="4" placeholder="Your Message" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
          <button type="submit" className="px-6 py-3 rounded-xl electric-gradient text-white text-sm font-bold">
            Send Message
          </button>
        </form>
      </div>
    </StorefrontLayout>
  );
}

export function LegalPage({ type }) {
  const isPrivacy = type === 'privacy';
  return (
    <StorefrontLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-soft space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider">
            {isPrivacy ? <ShieldCheck className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
            <span>NOVAMART Legal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#0A192F]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isPrivacy
              ? 'NOVAMART respects your privacy and safeguards personal data using end-to-end TLS encryption, tokenized payment processing, and strict zero-sale data commitments. We collect only information necessary to fulfill orders, verify sellers, and personalize recommendations.'
              : 'By accessing NOVAMART as a Customer or Verified Seller, you agree to abide by our Marketplace Authenticity Standards, 30-Day Buyer Protection Policy, and transparent commission & settlement schedules.'}
          </p>
          <ul className="space-y-2 text-sm text-slate-700 pt-2">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Transparent seller verification & product authenticity checks</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Encrypted payment handling across UPI, Cards, and COD</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Fair dispute resolution and 30-day return coverage</li>
          </ul>
        </div>
      </div>
    </StorefrontLayout>
  );
}

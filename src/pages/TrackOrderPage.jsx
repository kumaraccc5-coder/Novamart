import React, { useState } from 'react';
import { Truck, Search, CheckCircle2, MapPin, Package } from 'lucide-react';
import StorefrontLayout from '../components/layout/StorefrontLayout';
import StatusBadge from '../components/ui/StatusBadge';
import { useMarketplace } from '../context/MarketplaceContext';

export default function TrackOrderPage() {
  const { orders } = useMarketplace();
  const [orderQuery, setOrderQuery] = useState(orders[0]?.id || 'ORD-90482');
  const activeOrder = orders.find((o) => o.id.toLowerCase() === orderQuery.trim().toLowerCase()) || orders[0];

  return (
    <StorefrontLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
            <Truck className="w-3.5 h-3.5" /> Real-Time Logistics
          </span>
          <h1 className="text-3xl font-extrabold text-[#0A192F]">Track Your NOVAMART Order</h1>
          <p className="text-sm text-slate-500">Enter an Order ID (e.g., ORD-90482, ORD-90451, ORD-90419) to view live milestones.</p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-2 max-w-lg mx-auto bg-white p-2 rounded-2xl border border-slate-200 shadow-soft"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={orderQuery}
              onChange={(e) => setOrderQuery(e.target.value)}
              placeholder="Enter Order ID..."
              className="w-full pl-10 pr-3 py-2.5 text-sm font-semibold focus:outline-none"
            />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-xl electric-gradient text-white text-xs font-bold">
            Track
          </button>
        </form>

        {activeOrder && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-elevated space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-extrabold text-[#0A192F]">{activeOrder.id}</h2>
                  <StatusBadge status={activeOrder.status} />
                </div>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> {activeOrder.address}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-extrabold text-emerald-600">{activeOrder.eta}</p>
                <p className="text-xs text-slate-500">Seller: {activeOrder.sellerName}</p>
              </div>
            </div>

            {/* 4-Step Timeline */}
            <div className="grid sm:grid-cols-4 gap-4">
              {activeOrder.trackingSteps.map((step, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all ${
                    step.done ? 'bg-blue-50/70 border-blue-200' : 'bg-slate-50 border-slate-200/70 opacity-70'
                  }`}
                >
                  <CheckCircle2 className={`w-5 h-5 mb-2 ${step.done ? 'text-blue-600' : 'text-slate-400'}`} />
                  <p className="text-xs font-extrabold text-[#0A192F]">{step.label}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{step.time}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Package className="w-4 h-4" /> Shipment Contents
              </p>
              {activeOrder.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl bg-white object-contain p-1" />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">Qty: {item.qty} • {item.variant}</p>
                  </div>
                  <span className="font-bold text-sm text-[#0A192F]">${item.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </StorefrontLayout>
  );
}

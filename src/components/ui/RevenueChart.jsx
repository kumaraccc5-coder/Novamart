import React from 'react';

export default function RevenueChart({ data, title = 'Revenue Analytics', subtitle = 'Last 7 months performance' }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-base font-extrabold text-[#0A192F]">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
          +24.8% YoY
        </span>
      </div>

      <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-4">
        {data.map((item) => {
          const heightPct = Math.max(12, Math.round((item.value / maxVal) * 100));
          return (
            <div key={item.label} className="flex-1 flex flex-col items-center gap-2 group">
              <div className="text-[11px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                ${(item.value / 1000).toFixed(1)}k
              </div>
              <div className="w-full max-w-[44px] h-40 bg-slate-100 rounded-xl flex items-end overflow-hidden p-1">
                <div
                  style={{ height: `${heightPct}%` }}
                  className="w-full rounded-lg bg-gradient-to-t from-[#0A192F] via-[#1D4ED8] to-[#3B82F6] group-hover:brightness-110 transition-all duration-500"
                />
              </div>
              <span className="text-xs font-semibold text-slate-500">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

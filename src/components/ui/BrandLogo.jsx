import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ dark = false, size = 'md', subtitle = false }) {
  const iconDim = size === 'lg' ? 'w-11 h-11' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textClass = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group select-none">
      <div
        className={`${iconDim} rounded-xl electric-gradient flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform duration-200`}
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5 text-white" fill="none">
          <path
            d="M7 23V9L16 18L25 9V23"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="9" r="2.2" fill="#93C5FD" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${textClass} font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-[#0A192F]'
          }`}
        >
          NOVA<span className="text-[#2563EB]">MART</span>
        </span>
        {subtitle && (
          <span className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Everything You Need. One Marketplace.
          </span>
        )}
      </div>
    </Link>
  );
}

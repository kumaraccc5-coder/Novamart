import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, ShoppingCart, Heart, User } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';

export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const { cartCount, wishlist } = useMarketplace();

  const items = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/products', label: 'Explore', icon: Grid },
    { to: '/cart', label: 'Cart', icon: ShoppingCart, badge: cartCount },
    { to: '/account?tab=wishlist', label: 'Wishlist', icon: Heart, badge: wishlist.length },
    { to: '/account', label: 'Account', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.to;
        return (
          <Link
            key={item.label}
            to={item.to}
            className={`relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold transition-colors ${
              active ? 'text-blue-600' : 'text-slate-500'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
            {item.badge > 0 && (
              <span className="absolute top-0.5 right-2 min-w-[16px] h-4 px-1 rounded-full bg-blue-600 text-white text-[9px] font-bold flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

import React from 'react';
import {
  Smartphone,
  Cpu,
  Monitor,
  Laptop,
  ShoppingBag,
  Coffee,
  Gamepad2,
  Headphones,
  Watch,
  Home,
  Tag,
} from 'lucide-react';

const ICON_MAP = {
  Smartphone,
  Cpu,
  Monitor,
  Laptop,
  ShoppingBag,
  Coffee,
  Gamepad2,
  Headphones,
  Watch,
  Home,
  Tag,
};

export default function CategoryIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Tag;
  return <Icon className={className} />;
}

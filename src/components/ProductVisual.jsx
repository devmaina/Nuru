import React, { useState } from 'react';
import {
  LayoutGrid,
  Calendar,
  Compass,
  Award,
  Stamp,
  Clock,
  BookOpen,
  Monitor,
  ShieldCheck,
  Shirt,
  Package,
  GraduationCap,
  FileText,
  Signpost,
  BarChart3,
  CreditCard,
} from 'lucide-react';

const ICON_MAP = {
  whiteboard: LayoutGrid,
  timetable: Calendar,
  motivation: FileText,
  signage: Signpost,
  charter: BarChart3,
  scoreboard: BarChart3,
  noticeboard: LayoutGrid,
  stamp: Stamp,
  logo: ShieldCheck,
  modules: Compass,
  idcards: CreditCard,
  clock: Clock,
  badges: Award,
  registers: BookOpen,
  uniforms: Shirt,
  promo: Package,
  magazine: BookOpen,
  graduation: GraduationCap,
  smartboard: Monitor,
  erp: Monitor,
  stem: Compass,
  branding: ShieldCheck,
  printing: BookOpen,
  awards: Award,
};

export default function ProductVisual({ product, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${className}`}
      />
    );
  }

  const Icon = ICON_MAP[product.visualType] || Package;

  return (
    <div
      className={`w-full h-full bg-[#121214] text-white relative overflow-hidden flex flex-col justify-between p-5 select-none ${className}`}
    >
      {/* Subtle architectural grid lines */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(234,179,8,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(234,179,8,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
          {product.category}
        </span>
        <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <Icon size={18} />
        </div>
      </div>

      <div className="relative z-10 space-y-1.5 mt-auto">
        <div className="w-8 h-0.5 bg-amber-500" />
        <p className="font-display text-base font-bold leading-snug text-white line-clamp-2">
          {product.name}
        </p>
        <p className="text-xs font-mono text-zinc-400 truncate">{product.unit}</p>
      </div>
    </div>
  );
}

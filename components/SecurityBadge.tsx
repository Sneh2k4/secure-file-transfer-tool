
import React from 'react';

interface Props {
  label: string;
  active: boolean;
  icon: string;
}

export const SecurityBadge: React.FC<Props> = ({ label, active, icon }) => (
  <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border transition-all ${
    active ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400' : 'border-slate-700 bg-slate-800 text-slate-500'
  }`}>
    <i className={`fas ${icon} text-xs`}></i>
    <span className="text-xs font-semibold uppercase tracking-wider">{label}</span>
  </div>
);

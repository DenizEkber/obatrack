
import React from 'react';
import { ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';
import { KPIStats } from '../types';
import { COLORS } from '../constants';

const KPICard: React.FC<KPIStats> = ({ label, value, change, prefix, suffix, tooltip }) => {
  const isPositive = change && change > 0;

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1">
          {label}
          {tooltip && <Info size={14} className="cursor-help text-slate-400" />}
        </span>
      </div>
      <div className="flex items-end gap-2">
        <h3 className="text-3xl font-bold text-slate-900">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </h3>
        {change !== undefined && (
          <div className={`flex items-center text-sm font-semibold mb-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default KPICard;


import React from 'react';
import { Download, MoreHorizontal, RefreshCw } from 'lucide-react';
import { COLORS } from '../constants';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onExport?: (format: 'csv' | 'png' | 'json') => void;
  isRealtime?: boolean;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, subtitle, children, onExport, isRealtime }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="p-5 border-b border-slate-50 flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-slate-800 flex items-center gap-2">
            {title}
            {isRealtime && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            )}
          </h3>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onExport?.('csv')}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
            title="Export CSV"
          >
            <Download size={18} />
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>
      <div className="p-6 flex-grow">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;

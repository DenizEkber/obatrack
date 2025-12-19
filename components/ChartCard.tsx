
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
      <div className="p-4 sm:p-5 border-b border-slate-50 flex justify-between items-center">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm sm:text-base text-slate-800 flex items-center gap-2">
            <span className="truncate">{title}</span>
            {isRealtime && (
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            )}
          </h3>
          {subtitle && <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 truncate">{subtitle}</p>}
        </div>
        <div className="flex gap-1 sm:gap-2 shrink-0 ml-2">
          <button 
            onClick={() => onExport?.('csv')}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
            title="Export CSV"
          >
            <Download size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
            <MoreHorizontal size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
        </div>
      </div>
      <div className="p-4 sm:p-6 flex-grow">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;

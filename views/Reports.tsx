
import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { getMockReportsData, COLORS } from '../constants';
import KPICard from '../components/KPICard';
import ChartCard from '../components/ChartCard';
import { Granularity } from '../types';
import { Language, getTranslation } from '../translations';

interface ReportsProps {
  granularity: Granularity;
  isRealtime: boolean;
  language: Language;
}

const Reports: React.FC<ReportsProps> = ({ granularity, isRealtime, language }) => {
  const [drillDownData, setDrillDownData] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const mockData = getMockReportsData(language);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 640);
      setWindowWidth(width);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="space-y-6">
      {/* Scrollable KPI Area on Mobile */}
      <div className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
        {mockData.kpis.map((kpi, idx) => (
          <div key={idx} className="min-w-[280px] lg:min-w-0">
            <KPICard {...kpi} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="md:col-span-2 lg:col-span-2">
          <ChartCard 
            title={getTranslation('revenueVsTransactions', language)} 
            subtitle={`${getTranslation(granularity === Granularity.DAILY ? 'daily' : granularity === Granularity.MONTHLY ? 'monthly' : 'yearly', language)} ${getTranslation('performanceOverview', language)}`}
            isRealtime={isRealtime}
          >
            <div className="h-[280px] lg:h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockData.daily}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} hide={isMobile} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke={COLORS.primary} 
                    strokeWidth={3} 
                    dot={false}
                    activeDot={{ r: 6, fill: COLORS.primary }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="transactions" 
                    stroke={COLORS.accent} 
                    strokeWidth={2} 
                    strokeDasharray="4 4"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <ChartCard title={getTranslation('topProducts', language)}>
            <div className="space-y-4">
              <div className="h-[180px] sm:h-[200px] lg:h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={mockData.topProducts}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fontSize: windowWidth < 640 ? 9 : 10}} 
                      width={windowWidth < 640 ? 60 : 70} 
                    />
                    <Tooltip cursor={{fill: '#f8fafb'}} />
                    <Bar dataKey="units" fill={COLORS.primary} radius={[0, 4, 4, 0]} barSize={windowWidth < 640 ? 12 : 14} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {/* Product Legend */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-3 border-t border-slate-100">
                {mockData.topProducts.map((product, index) => {
                  const total = mockData.topProducts.reduce((sum, p) => sum + p.units, 0);
                  const percentage = ((product.units / total) * 100).toFixed(1);
                  return (
                    <div key={index} className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <div 
                          className="w-3.5 h-3.5 rounded-sm shrink-0 shadow-sm" 
                          style={{ backgroundColor: COLORS.primary }}
                        />
                        <span className="text-xs sm:text-sm font-medium text-slate-700 truncate">{product.name}</span>
                      </div>
                      <div className="flex items-center gap-2 ml-3 shrink-0">
                        <span className="text-xs sm:text-sm font-bold text-slate-900">{product.units.toLocaleString()}</span>
                        <span className="text-[10px] sm:text-xs text-slate-500 font-medium bg-slate-100 px-1.5 py-0.5 rounded">{percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ChartCard>

          <ChartCard title={getTranslation('deptShare', language)}>
            <div className="space-y-4">
              <div className="h-[180px] sm:h-[200px] lg:h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mockData.categoryRevenue}
                      cx="50%"
                      cy="50%"
                      innerRadius={windowWidth < 640 ? 35 : 45}
                      outerRadius={windowWidth < 640 ? 55 : 65}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {mockData.categoryRevenue.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={[COLORS.primary, COLORS.accent, COLORS.warning, COLORS.success, COLORS.danger][index % 5]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Category Legend */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-3 border-t border-slate-100">
                {mockData.categoryRevenue.map((category, index) => {
                  const total = mockData.categoryRevenue.reduce((sum, c) => sum + c.value, 0);
                  const percentage = ((category.value / total) * 100).toFixed(1);
                  const colors = [COLORS.primary, COLORS.accent, COLORS.warning, COLORS.success, COLORS.danger];
                  return (
                    <div key={index} className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <div 
                          className="w-3.5 h-3.5 rounded-sm shrink-0 shadow-sm" 
                          style={{ backgroundColor: colors[index % 5] }}
                        />
                        <span className="text-xs sm:text-sm font-medium text-slate-700 truncate">{category.name}</span>
                      </div>
                      <div className="flex items-center gap-2 ml-3 shrink-0">
                        <span className="text-xs sm:text-sm font-bold text-slate-900">${category.value.toLocaleString()}</span>
                        <span className="text-[10px] sm:text-xs text-slate-500 font-medium bg-slate-100 px-1.5 py-0.5 rounded">{percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ChartCard>
        </div>
      </div>
    </div>
  );
};

export default Reports;

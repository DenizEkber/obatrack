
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
  const mockData = getMockReportsData(language);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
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

        <div className="space-y-6">
          <ChartCard title={getTranslation('topProducts', language)}>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={mockData.topProducts}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 10}} width={70} />
                  <Tooltip cursor={{fill: '#f8fafb'}} />
                  <Bar dataKey="units" fill={COLORS.primary} radius={[0, 4, 4, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <ChartCard title={getTranslation('deptShare', language)}>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockData.categoryRevenue}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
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
          </ChartCard>
        </div>
      </div>
    </div>
  );
};

export default Reports;

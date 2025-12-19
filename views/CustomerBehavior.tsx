
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  ComposedChart, Line, AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { getMockBehaviorData, COLORS } from '../constants';
import KPICard from '../components/KPICard';
import ChartCard from '../components/ChartCard';
import { Granularity } from '../types';
import { Language, getTranslation } from '../translations';

interface BehaviorProps {
  granularity: Granularity;
  isRealtime: boolean;
  language: Language;
}

const CustomerBehavior: React.FC<BehaviorProps> = ({ granularity, isRealtime, language }) => {
  const mockData = getMockBehaviorData(language);
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockData.kpis.map((kpi, idx) => (
          <KPICard key={idx} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title={getTranslation('offerPerformanceComparison', language)} subtitle={getTranslation('personalizedOffersSentVsRedeemed', language)}>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={mockData.funnel}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                  <Bar dataKey="value" fill={COLORS.accent} radius={[8, 8, 0, 0]} barSize={60} />
                  <Line type="monotone" dataKey="value" stroke={COLORS.primary} strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="space-y-6">
          <ChartCard title={getTranslation('conversionFunnelEfficiency', language)}>
            <div className="h-[220px] flex flex-col items-center justify-center">
              {mockData.funnel.map((step, idx) => (
                <div 
                  key={idx} 
                  className="w-full text-center py-2 mb-2 rounded-lg border border-slate-100 flex justify-between px-4 items-center"
                  style={{ opacity: 1 - (idx * 0.2) }}
                >
                  <span className="text-xs font-bold text-slate-500 uppercase">{step.name}</span>
                  <span className="text-lg font-bold" style={{ color: step.fill }}>{step.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </ChartCard>

          <ChartCard title={getTranslation('offerTypeDistribution', language)}>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockData.offerDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {mockData.offerDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={[COLORS.primary, COLORS.accent, COLORS.warning][index % 3]} />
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

export default CustomerBehavior;

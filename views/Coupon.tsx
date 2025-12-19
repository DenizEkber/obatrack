
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend
} from 'recharts';
import { Plus, Ticket, Search, Filter, MoreVertical, Download } from 'lucide-react';
import { getMockCouponData, COLORS } from '../constants';
import KPICard from '../components/KPICard';
import ChartCard from '../components/ChartCard';
import { Language, getTranslation } from '../translations';

interface CouponProps {
  language: Language;
}

const Coupon: React.FC<CouponProps> = ({ language }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mockData = getMockCouponData(language);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockData.kpis.map((kpi, idx) => (
          <KPICard key={idx} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title={getTranslation('couponDistribution', language)} subtitle={getTranslation('activeVsRedeemed', language)}>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4 bg-slate-50 p-1 rounded-xl">
                <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-slate-900 bg-white rounded-lg shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-[#0B3B66]" />
                  {getTranslation('created', language)}
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-slate-500">
                  <div className="w-2 h-2 rounded-full bg-[#1F6F3A]" />
                  {getTranslation('used', language)}
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-[#1F6F3A] text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-50"
              >
                <Plus size={18} />
                {getTranslation('newCoupon', language)}
              </button>
            </div>
            
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockData.recent}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="code" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                  <Bar dataKey="used" fill={COLORS.accent} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="value" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mt-6">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800">{getTranslation('recentCoupons', language)}</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder={getTranslation('searchCodes', language)} className="pl-9 pr-4 py-1.5 bg-slate-50 border-none rounded-lg text-sm focus:ring-1 focus:ring-[#1F6F3A]" />
                </div>
                <button className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400">
                  <Filter size={18} />
                </button>
              </div>
            </div>
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50/50 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                <tr>
                  <th className="px-6 py-4">{getTranslation('code', language)}</th>
                  <th className="px-6 py-4">{getTranslation('type', language)}</th>
                  <th className="px-6 py-4">{getTranslation('value', language)}</th>
                  <th className="px-6 py-4">{getTranslation('redeemed', language)}</th>
                  <th className="px-6 py-4">{getTranslation('status', language)}</th>
                  <th className="px-6 py-4 text-right">{getTranslation('action', language)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {mockData.recent.map((coupon, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-slate-900">{coupon.code}</td>
                    <td className="px-6 py-4 capitalize">{coupon.type}</td>
                    <td className="px-6 py-4 font-bold">{coupon.value}{coupon.type === 'percent' ? '%' : '$'}</td>
                    <td className="px-6 py-4">{coupon.used} {getTranslation('users', language)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        coupon.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {coupon.status === 'active' ? getTranslation('activeStatus', language) : getTranslation('expired', language)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1 text-slate-400 hover:text-slate-900">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <ChartCard title={getTranslation('couponTypeShare', language)}>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockData.types}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {mockData.types.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={[COLORS.primary, COLORS.accent, COLORS.warning][index % 3]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <div className="bg-emerald-900 text-white p-6 rounded-3xl shadow-xl shadow-emerald-100 relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                <Ticket className="text-emerald-300" />
              </div>
              <h3 className="text-xl font-bold mb-2">{getTranslation('campaignPower', language)}</h3>
              <p className="text-emerald-100 text-sm leading-relaxed mb-6">
                {getTranslation('couponsLinked', language)} <span className="font-bold underline">{getTranslation('higherRedemption', language)}</span> {getTranslation('comparedTo', language)}
              </p>
              <div className="h-2 w-full bg-emerald-800 rounded-full mb-2">
                <div className="h-full bg-emerald-400 rounded-full w-[72%]" />
              </div>
              <p className="text-[10px] text-emerald-300 uppercase tracking-widest font-bold">{getTranslation('optimizationScore', language)} 72%</p>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">{getTranslation('createCoupon', language)}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">{getTranslation('couponCode', language)}</label>
                <div className="flex gap-2">
                  <input type="text" className="flex-grow border rounded-lg p-2.5 text-sm uppercase font-mono" placeholder={getTranslation('placeholderCode', language)} />
                  <button className="px-4 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200">{getTranslation('auto', language)}</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">{getTranslation('discountType', language)}</label>
                  <select className="w-full border rounded-lg p-2.5 text-sm">
                    <option>{getTranslation('percentage', language)}</option>
                    <option>{getTranslation('fixedAmount', language)}</option>
                    <option>{getTranslation('buyXGetY', language)}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500 uppercase">{getTranslation('value', language)}</label>
                  <input type="number" className="w-full border rounded-lg p-2.5 text-sm" placeholder={getTranslation('placeholderValue', language)} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">{getTranslation('targetAudience', language)}</label>
                <select className="w-full border rounded-lg p-2.5 text-sm">
                  <option>{getTranslation('allCustomers', language)}</option>
                  <option>{getTranslation('segmentInactive', language)}</option>
                  <option>{getTranslation('segmentHighFrequency', language)}</option>
                  <option>{getTranslation('segmentDairyLovers', language)}</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setIsModalOpen(false)} className="flex-grow bg-[#1F6F3A] text-white py-3 rounded-xl font-bold hover:bg-emerald-800 transition-all">
                  {getTranslation('generateCoupon', language)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Coupon;


import React, { useState } from 'react';
import { Zap, Plus, Info, Sparkles, ChevronRight } from 'lucide-react';
import { getMockStreakData, COLORS } from '../constants';
import KPICard from '../components/KPICard';
import ChartCard from '../components/ChartCard';
import { Language, getTranslation } from '../translations';

interface StreakProps {
  language: Language;
}

const Streak: React.FC<StreakProps> = ({ language }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const mockData = getMockStreakData(language);

  return (
    <div className="space-y-6">
      <div className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
        {mockData.kpis.map((kpi, idx) => (
          <div key={idx} className="min-w-[280px] lg:min-w-0">
            <KPICard {...kpi} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 order-2 lg:order-1">
          <ChartCard title={getTranslation('liveLeaderboard', language)} subtitle={getTranslation('topPerformingStreakShoppers', language)}>
            <div className="overflow-x-auto -mx-6 px-6">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
                    <th className="pb-3 pr-2">{getTranslation('user', language)}</th>
                    <th className="pb-3">{getTranslation('streakLabel', language)}</th>
                    <th className="pb-3 text-right">{getTranslation('status', language)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {mockData.leaderboard.map((user, idx) => (
                    <tr key={idx} className="group hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => setSelectedUser(user)}>
                      <td className="py-4 font-mono text-xs font-bold text-slate-500">
                        {user.user_id}
                      </td>
                      <td className="py-4 min-w-[120px]">
                        <div className="flex items-center gap-3">
                          <div className="flex-grow bg-slate-100 h-1.5 rounded-full overflow-hidden max-w-[80px]">
                            <div className="bg-[#1F6F3A] h-full" style={{ width: `${(user.progress / user.total) * 100}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-slate-600">{user.progress}/{user.total}</span>
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <ChevronRight size={16} className="ml-auto text-slate-300" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ChartCard>
        </div>

        <div className="space-y-6 order-1 lg:order-2">
          <div className="bg-[#0B3B66] text-white p-6 rounded-2xl shadow-lg relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-white/10 p-2 rounded-lg"><Sparkles size={20} className="text-amber-300" /></div>
                <h3 className="font-bold">{getTranslation('launchAICampaign', language)}</h3>
              </div>
              <p className="text-blue-100 text-sm mb-6 leading-relaxed">
                {getTranslation('projectedLift', language)} <strong>18.4%</strong> {getTranslation('liftInDairy', language)}
              </p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-white text-[#0B3B66] py-3.5 rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Plus size={18} />
                {getTranslation('createNew', language)}
              </button>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/5 rounded-full blur-xl group-hover:scale-125 transition-transform" />
          </div>

          <ChartCard title={getTranslation('campaignFunnel', language)}>
            <div className="space-y-5 pt-2">
              {[
                { label: getTranslation('optIn', language), value: 3450, color: '#0B3B66' },
                { label: getTranslation('active', language), value: 2100, color: '#1F6F3A' },
                { label: getTranslation('reward', language), value: 480, color: '#16A34A' },
              ].map((step, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    <span>{step.label}</span>
                    <span className="text-slate-900">{step.value}</span>
                  </div>
                  <div className="w-full bg-slate-50 h-2.5 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${(step.value / 3450) * 100}%`, backgroundColor: step.color }} />
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>

      {/* Modal / Bottom Sheet for Mobile */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-t-[32px] sm:rounded-[32px] p-6 shadow-2xl animate-slide-up sm:animate-none">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 sm:hidden" />
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-900">{getTranslation('newStreakCampaign', language)}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 text-2xl font-light">×</button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{getTranslation('name', language)}</label>
                <input type="text" className="w-full bg-slate-50 border-none p-4 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-[#1F6F3A]" placeholder={getTranslation('exampleCampaign', language)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{getTranslation('days', language)}</label>
                  <input type="number" className="w-full bg-slate-50 border-none p-4 rounded-2xl text-sm font-bold" defaultValue={5} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{getTranslation('rewardLabel', language)}</label>
                  <select className="w-full bg-slate-50 border-none p-4 rounded-2xl text-sm font-bold">
                    <option>{getTranslation('credit5', language)}</option>
                    <option>{getTranslation('freeItem', language)}</option>
                  </select>
                </div>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3">
                <Sparkles size={18} className="text-emerald-600 mt-1 shrink-0" />
                <p className="text-xs text-emerald-800 font-medium">
                  <strong>{getTranslation('aiSuggestion', language)}</strong> {getTranslation('targetSegment', language)}
                </p>
              </div>
              <button className="w-full bg-[#1F6F3A] text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-100 active:scale-95 transition-all mt-4">
                {getTranslation('launchNow', language)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Streak;

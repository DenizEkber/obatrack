
import React from 'react';
import { Zap, BarChart3, Users, Ticket, ArrowRight } from 'lucide-react';
import { Language, getTranslation } from '../translations';

interface LandingProps {
  onLogin: () => void;
  language?: Language;
}

const Landing: React.FC<LandingProps> = ({ onLogin, language = 'az' }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-emerald-100">
      <nav className="fixed w-full bg-white/90 backdrop-blur-lg z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1F6F3A] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-100">O</div>
              <span className="text-2xl font-black text-slate-900 tracking-tighter">Obatrack</span>
            </div>
            <button 
              onClick={onLogin}
              className="bg-[#1F6F3A] text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-100 active:scale-95"
            >
              {getTranslation('managerLogin', language)}
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        <section className="py-20 lg:py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-[#1F6F3A] px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8 border border-emerald-100">
              <Zap size={14} fill="currentColor" />
              {getTranslation('newFeature', language)}
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]">
              {getTranslation('platformTitle', language)} <span className="text-[#1F6F3A]">{getTranslation('modernSupermarkets', language)}</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              {getTranslation('platformDescription', language)}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={onLogin} className="bg-[#1F6F3A] text-white px-10 py-5 rounded-2xl text-lg font-black hover:bg-emerald-800 transition-all shadow-2xl shadow-emerald-200 active:scale-95 flex items-center justify-center gap-2">
                {getTranslation('startGrowing', language)} <ArrowRight size={20} />
              </button>
              <button className="bg-white text-slate-900 border-2 border-slate-100 px-10 py-5 rounded-2xl text-lg font-black hover:bg-slate-50 transition-all active:scale-95">
                {getTranslation('watchDemo', language)}
              </button>
            </div>
          </div>
        </section>

        <section className="py-24 bg-slate-50 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <BarChart3 />, title: getTranslation('realtimeBI', language), desc: getTranslation('realtimeBIDesc', language) },
              { icon: <Zap />, title: getTranslation('aiPersonalization', language), desc: getTranslation('aiPersonalizationDesc', language) },
              { icon: <Users />, title: getTranslation('streakLoyalty', language), desc: getTranslation('streakLoyaltyDesc', language) },
              { icon: <Ticket />, title: getTranslation('couponWallet', language), desc: getTranslation('couponWalletDesc', language) },
            ].map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="w-14 h-14 bg-emerald-50 rounded-[20px] flex items-center justify-center text-[#1F6F3A] mb-8">
                  {React.cloneElement(f.icon as React.ReactElement, { size: 28 })}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{f.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 grayscale">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black text-lg">O</div>
            <span className="text-xl font-black text-slate-900 tracking-tighter">Obatrack</span>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-slate-900">{getTranslation('security', language)}</a>
            <a href="#" className="hover:text-slate-900">{getTranslation('privacy', language)}</a>
            <a href="#" className="hover:text-slate-900">{getTranslation('docs', language)}</a>
          </div>
          <p className="text-xs text-slate-400 font-medium">© 2025 Obatrack Analytics Group.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

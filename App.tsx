
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { 
  Bell, Calendar, LogOut, Menu, Sparkles, ChevronDown, 
  LayoutDashboard, Search, Settings as SettingsIcon, Globe
} from 'lucide-react';
import { COLORS, NAVIGATION_ITEMS } from './constants';
import { DashboardSection, Granularity } from './types';
import Landing from './views/Landing';
import Login from './views/Login';
import Reports from './views/Reports';
import CustomerBehavior from './views/CustomerBehavior';
import Streak from './views/Streak';
import Coupon from './views/Coupon';
import MobileNav from './components/MobileNav';
import { getAIInsights } from './services/geminiService';
import { getTranslation, Language } from './translations';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeSection, setActiveSection] = useState<DashboardSection>(DashboardSection.REPORTS);
  const [granularity, setGranularity] = useState<Granularity>(Granularity.DAILY);
  const [isRealtime, setIsRealtime] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [aiInsight, setAiInsight] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [language, setLanguage] = useState<Language>('az');

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isRealtime && isLoggedIn) {
      const interval = setInterval(() => {
        setLastUpdate(new Date());
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [isRealtime, isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn) {
      setAiInsight(null);
      getAIInsights(activeSection, { timestamp: lastUpdate.toISOString(), isMobile })
        .then(setAiInsight);
    }
  }, [isLoggedIn, activeSection]);

  if (!isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<Landing onLogin={() => window.location.hash = '#/login'} language={language} />} />
          <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} language={language} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    );
  }

  const renderContent = () => {
    switch (activeSection) {
      case DashboardSection.REPORTS:
        return <Reports granularity={granularity} isRealtime={isRealtime} language={language} />;
      case DashboardSection.CUSTOMER_BEHAVIOR:
        return <CustomerBehavior granularity={granularity} isRealtime={isRealtime} language={language} />;
      case DashboardSection.STREAK:
        return <Streak language={language} />;
      case DashboardSection.COUPON:
        return <Coupon language={language} />;
      default:
        return <div className="p-12 text-center text-slate-400">Section {activeSection} Coming Soon</div>;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFB] overflow-hidden">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <aside 
          className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-100 flex flex-col transition-all duration-300 z-30`}
        >
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1F6F3A] rounded-lg flex items-center justify-center text-white font-bold shrink-0">O</div>
            {isSidebarOpen && <span className="text-xl font-bold text-slate-900 tracking-tight">Obatrack</span>}
          </div>

          <nav className="flex-grow px-4 space-y-2 py-4">
            {NAVIGATION_ITEMS.map((item) => {
              const labelKey = item.id === DashboardSection.REPORTS ? 'reports' :
                               item.id === DashboardSection.CUSTOMER_BEHAVIOR ? 'customerBehavior' :
                               item.id === DashboardSection.STREAK ? 'streak' :
                               item.id === DashboardSection.COUPON ? 'coupon' : 'settings';
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                    activeSection === item.id 
                      ? 'bg-emerald-50 text-[#1F6F3A] font-semibold shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className={activeSection === item.id ? 'text-[#1F6F3A]' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  {isSidebarOpen && <span>{getTranslation(labelKey as any, language)}</span>}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-50">
            <button 
              onClick={() => setIsLoggedIn(false)}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all"
            >
              <LogOut size={20} />
              {isSidebarOpen && <span>{getTranslation('logout', language)}</span>}
            </button>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col min-w-0 h-full relative">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 lg:px-8 z-20 sticky top-0 shrink-0">
          <div className="flex items-center gap-4">
            {isMobile ? (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#1F6F3A] rounded-lg flex items-center justify-center text-white font-bold text-sm">O</div>
                <span className="font-bold text-slate-900 lg:hidden">Obatrack</span>
              </div>
            ) : (
              <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                <Menu size={20} />
              </button>
            )}
            <div className="h-6 w-px bg-slate-100 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase">{getTranslation('store', language)}</span>
              <select className="bg-transparent text-xs font-bold text-slate-800 outline-none">
                <option>Manhattan #01</option>
                <option>Brooklyn #04</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-6">
            {!isMobile && (
              <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-lg border border-slate-100">
                {Object.values(Granularity).map((g) => {
                  const granularityKey = g === Granularity.DAILY ? 'daily' : g === Granularity.MONTHLY ? 'monthly' : 'yearly';
                  return (
                    <button
                      key={g}
                      onClick={() => setGranularity(g)}
                      className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                        granularity === g ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'
                      }`}
                    >
                      {getTranslation(granularityKey as any, language)}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex items-center gap-2">
              <div className="flex flex-col items-end hidden xs:flex">
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${isRealtime ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`} />
                  <span className="text-[10px] font-bold text-slate-700">{isRealtime ? getTranslation('live', language) : getTranslation('off', language)}</span>
                </div>
              </div>
              <button 
                onClick={() => setLanguage(language === 'en' ? 'az' : 'en')}
                className="p-2 text-slate-400 hover:bg-slate-50 rounded-full"
                title={language === 'en' ? 'Azərbaycan dilinə keç' : 'Switch to English'}
              >
                <Globe size={20} />
              </button>
              <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-full">
                <Bell size={20} />
              </button>
              <img src="https://picsum.photos/seed/admin/32/32" className="w-8 h-8 rounded-lg border border-slate-100" alt="Avatar" />
            </div>
          </div>
        </header>

        {/* Scrollable Canvas */}
        <div className="flex-grow overflow-y-auto custom-scrollbar p-4 lg:p-8 pb-24 lg:pb-12">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {activeSection === DashboardSection.REPORTS ? getTranslation('reports', language) :
                   activeSection === DashboardSection.CUSTOMER_BEHAVIOR ? getTranslation('customerBehavior', language) :
                   activeSection === DashboardSection.STREAK ? getTranslation('streak', language) :
                   activeSection === DashboardSection.COUPON ? getTranslation('coupon', language) :
                   getTranslation('settings', language)}
                </h1>
                <p className="text-slate-500 text-sm mt-0.5">{getTranslation('performanceTracking', language)}</p>
              </div>
              <div className="flex gap-2">
                 {isMobile && (
                    <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl">
                      {Object.values(Granularity).map((g) => {
                        const granularityKey = g === Granularity.DAILY ? 'daily' : g === Granularity.MONTHLY ? 'monthly' : 'yearly';
                        return (
                          <button
                            key={g}
                            onClick={() => setGranularity(g)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                              granularity === g ? 'bg-slate-900 text-white' : 'text-slate-400'
                            }`}
                          >
                            {getTranslation(granularityKey as any, language).charAt(0)}
                          </button>
                        );
                      })}
                    </div>
                  )}
                <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-600">
                  <Calendar size={14} />
                  Dec 12 - 18
                </button>
              </div>
            </div>

            {/* AI Insights Card */}
            <div className={`transition-all duration-500 ${aiInsight ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {aiInsight && (
                <div className="bg-gradient-to-br from-[#1F6F3A] to-[#0B3B66] p-0.5 rounded-2xl shadow-lg">
                  <div className="bg-white/95 backdrop-blur-sm rounded-[14px] p-5 flex items-start gap-4">
                    <div className="bg-emerald-50 p-2.5 rounded-xl text-[#1F6F3A] shrink-0">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{getTranslation('smartInsightAI', language)}</span>
                        <span className="text-[10px] text-slate-400 font-bold px-1.5 py-0.5 bg-slate-100 rounded">{(aiInsight.confidence * 100).toFixed(0)}% {getTranslation('confidence', language)}</span>
                      </div>
                      <p className="text-slate-800 text-sm font-medium leading-relaxed mb-2 italic">"{aiInsight.insight}"</p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <span className="text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded">{getTranslation('recommendation', language)}</span>
                        <span className="text-xs font-semibold text-[#1F6F3A]">{aiInsight.recommendation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {renderContent()}
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <MobileNav activeSection={activeSection} setActiveSection={setActiveSection} language={language} />
      </main>
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { Language, getTranslation } from '../translations';

interface LoginProps {
  onLogin: () => void;
  language?: Language;
}

const Login: React.FC<LoginProps> = ({ onLogin, language = 'az' }) => {
  const [email, setEmail] = useState('manager@obatrack.ai');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:flex flex-col justify-center p-12 lg:p-24 bg-[#0B3B66] text-white md:w-1/2 lg:w-3/5 relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#0B3B66] font-extrabold text-2xl mb-12 shadow-2xl">O</div>
          <h1 className="text-5xl font-extrabold mb-8 tracking-tight">{getTranslation('enterpriseIntelligence', language)}</h1>
          <p className="text-xl text-blue-100 leading-relaxed mb-12">
            {getTranslation('unlockPower', language)}
          </p>
          <div className="flex gap-4">
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
              <p className="text-3xl font-bold">12k+</p>
              <p className="text-sm text-blue-200">{getTranslation('dailyTransactions', language)}</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
              <p className="text-3xl font-bold">18%</p>
              <p className="text-sm text-blue-200">{getTranslation('avgBasketLift', language)}</p>
            </div>
          </div>
        </div>
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-white opacity-5 rounded-full" />
        <div className="absolute bottom-[5%] left-[-5%] w-[300px] h-[300px] bg-emerald-500 opacity-5 rounded-full" />
      </div>

      <div className="flex-grow flex flex-col justify-center items-center p-8 bg-[#F8FAFB]">
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl shadow-slate-200 border border-slate-100">
          <div className="md:hidden flex justify-center mb-8">
            <div className="w-12 h-12 bg-[#1F6F3A] rounded-xl flex items-center justify-center text-white font-bold text-2xl">O</div>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">{getTranslation('welcomeBack', language)}</h2>
          <p className="text-slate-500 mb-8">{getTranslation('enterCredentials', language)}</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">{getTranslation('workEmail', language)}</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1F6F3A] focus:outline-none transition-all"
                placeholder="manager@obatrack.ai"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">{getTranslation('password', language)}</label>
                <a href="#" className="text-xs font-bold text-[#1F6F3A] hover:underline">{getTranslation('forgot', language)}</a>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#1F6F3A] focus:outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" className="rounded text-[#1F6F3A] focus:ring-[#1F6F3A]" defaultChecked />
              <span className="text-sm text-slate-500">{getTranslation('keepSignedIn', language)}</span>
            </div>
            <button className="w-full bg-[#1F6F3A] text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-800 shadow-xl shadow-emerald-100 transition-all flex items-center justify-center gap-3">
              {getTranslation('signInToDashboard', language)}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500">{getTranslation('dontHaveAccess', language)} <a href="#" className="font-bold text-[#0B3B66] hover:underline">{getTranslation('contactAdministrator', language)}</a></p>
          </div>
        </div>
        <p className="mt-12 text-slate-400 text-sm">{getTranslation('protectedBy', language)}</p>
      </div>
    </div>
  );
};

export default Login;

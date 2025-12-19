
import React from 'react';
import { NAVIGATION_ITEMS } from '../constants';
import { DashboardSection } from '../types';
import { getTranslation, Language } from '../translations';

interface MobileNavProps {
  activeSection: DashboardSection;
  setActiveSection: (section: DashboardSection) => void;
  language: Language;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeSection, setActiveSection, language }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-1 flex justify-around items-center z-50 lg:hidden safe-area-bottom">
      {NAVIGATION_ITEMS.map((item) => {
        const labelKey = item.id === DashboardSection.REPORTS ? 'reports' :
                         item.id === DashboardSection.CUSTOMER_BEHAVIOR ? 'customerBehavior' :
                         item.id === DashboardSection.STREAK ? 'streak' :
                         item.id === DashboardSection.COUPON ? 'coupon' : 'settings';
        const translatedLabel = getTranslation(labelKey as any, language);
        return (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all min-w-[64px] ${
              activeSection === item.id 
                ? 'text-[#1F6F3A]' 
                : 'text-slate-400'
            }`}
            aria-label={translatedLabel}
          >
            <div className={`p-1 rounded-lg transition-colors ${activeSection === item.id ? 'bg-emerald-50' : ''}`}>
              {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
            </div>
            <span className="text-[10px] font-bold mt-1 uppercase tracking-tighter truncate w-full text-center">
              {translatedLabel.split(' ')[0]}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default MobileNav;

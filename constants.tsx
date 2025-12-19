
import React from 'react';
import { ShoppingBag, BarChart3, Users, Zap, Ticket, Settings, Bell, Calendar, Wallet } from 'lucide-react';
import { DashboardSection } from './types';
import { getTranslation, Language } from './translations';

export const COLORS = {
  primary: '#1F6F3A',
  accent: '#0B3B66',
  background: '#F8FAFB',
  success: '#16A34A',
  warning: '#F59E0B',
  danger: '#EF4444',
  muted: '#6B7280'
};

export const NAVIGATION_ITEMS = [
  { id: DashboardSection.REPORTS, icon: <BarChart3 size={20} />, label: 'Reports' },
  { id: DashboardSection.CUSTOMER_BEHAVIOR, icon: <Users size={20} />, label: 'Customer Behave' },
  { id: DashboardSection.STREAK, icon: <Zap size={20} />, label: 'Streak' },
  { id: DashboardSection.COUPON, icon: <Ticket size={20} />, label: 'Coupon' },
  { id: DashboardSection.SETTINGS, icon: <Settings size={20} />, label: 'Settings' },
];

export const getMockReportsData = (lang: Language = 'en') => ({
  kpis: [
    { label: getTranslation('totalTransactions', lang), value: 12458, change: 12.5 },
    { label: getTranslation('totalRevenue', lang), value: 987564.30, change: 8.2, prefix: '$' },
    { label: getTranslation('avgBasketValue', lang), value: 79.22, change: -1.4, prefix: '$' },
    { label: getTranslation('peakHour', lang), value: '18:00', tooltip: getTranslation('hourWithMostTransactions', lang) },
  ],
  daily: Array.from({ length: 24 }).map((_, i) => ({
    time: `${i.toString().padStart(2, '0')}:00`,
    transactions: Math.floor(Math.random() * 500) + 50,
    revenue: Math.floor(Math.random() * 5000) + 1000,
  })),
  topProducts: [
    { name: getTranslation('milk', lang), units: 4200 },
    { name: getTranslation('bread', lang), units: 3800 },
    { name: getTranslation('eggs', lang), units: 3100 },
    { name: getTranslation('cocaCola', lang), units: 2800 },
    { name: getTranslation('bananas', lang), units: 2500 },
  ],
  categoryRevenue: [
    { name: getTranslation('dairy', lang), value: 240000 },
    { name: getTranslation('bakery', lang), value: 180000 },
    { name: getTranslation('produce', lang), value: 210000 },
    { name: getTranslation('beverages', lang), value: 150000 },
    { name: getTranslation('meat', lang), value: 207564 },
  ]
});

export const MOCK_REPORTS_DATA = getMockReportsData('en');

export const getMockBehaviorData = (lang: Language = 'en') => ({
  kpis: [
    { label: getTranslation('personalizedOffersSent', lang), value: 10200, change: 5.4 },
    { label: getTranslation('offersRedeemed', lang), value: 4080, change: 14.2 },
    { label: getTranslation('conversionRate', lang), value: '40%', tooltip: getTranslation('offersRedeemedOffersSent', lang) },
    { label: getTranslation('avgAIUplift', lang), value: '12.4%', change: 2.1 },
  ],
  funnel: [
    { name: getTranslation('offersShown', lang), value: 15000, fill: '#0B3B66' },
    { name: getTranslation('clicked', lang), value: 8500, fill: '#1F6F3A' },
    { name: getTranslation('purchased', lang), value: 4080, fill: '#16A34A' },
  ],
  offerDistribution: [
    { name: getTranslation('discount', lang), value: 45 },
    { name: getTranslation('bundle', lang), value: 30 },
    { name: getTranslation('couponType', lang), value: 25 },
  ]
});

export const MOCK_BEHAVIOR_DATA = getMockBehaviorData('en');

export const getMockStreakData = (lang: Language = 'en') => ({
  kpis: [
    { label: getTranslation('activeCampaigns', lang), value: 8 },
    { label: getTranslation('totalParticipants', lang), value: 3450, change: 18.5 },
    { label: getTranslation('completionRate', lang), value: '14.2%', change: 4.3 },
    { label: getTranslation('rewardsIssued', lang), value: 1240, change: 11.2 },
  ],
  leaderboard: [
    { user_id: 'U_a1b2', progress: 9, total: 10, last_visit: '2025-12-18' },
    { user_id: 'U_c3d4', progress: 7, total: 10, last_visit: '2025-12-18' },
    { user_id: 'U_e5f6', progress: 6, total: 10, last_visit: '2025-12-17' },
    { user_id: 'U_g7h8', progress: 5, total: 7, last_visit: '2025-12-16' },
    { user_id: 'U_i9j0', progress: 4, total: 10, last_visit: '2025-12-18' },
    { user_id: 'U_k1l2', progress: 3, total: 5, last_visit: '2025-12-15' },
    { user_id: 'U_m3n4', progress: 2, total: 10, last_visit: '2025-12-18' },
  ]
});

export const MOCK_STREAK_DATA = getMockStreakData('en');

export const getMockCouponData = (lang: Language = 'en') => ({
  kpis: [
    { label: getTranslation('couponsCreated', lang), value: 3200, change: 2.5 },
    { label: getTranslation('couponsUsed', lang), value: 1560, change: 8.8 },
    { label: getTranslation('redemptionRate', lang), value: '48.7%', change: 6.2 },
    { label: getTranslation('avgDiscount', lang), value: '12%', prefix: '$' },
  ],
  recent: [
    { code: 'STREAK10', type: 'percent', value: 10, used: 120, status: 'active' },
    { code: 'MORNING5', type: 'fixed', value: 5, used: 450, status: 'active' },
    { code: 'MILKBUY1', type: 'buyXgetY', value: 1, used: 890, status: 'active' },
    { code: 'XMAS2024', type: 'percent', value: 20, used: 1200, status: 'expired' },
  ],
  types: [
    { name: getTranslation('singleUse', lang), value: 60 },
    { name: getTranslation('multiUse', lang), value: 25 },
    { name: getTranslation('targeted', lang), value: 15 },
  ]
});

export const MOCK_COUPON_DATA = getMockCouponData('en');

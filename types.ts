
export enum Granularity {
  DAILY = 'Daily',
  MONTHLY = 'Monthly',
  YEARLY = 'Yearly'
}

export enum DashboardSection {
  REPORTS = 'Reports',
  CUSTOMER_BEHAVIOR = 'Customer Behave',
  STREAK = 'Streak',
  COUPON = 'Coupon',
  SETTINGS = 'Settings'
}

export interface KPIStats {
  label: string;
  value: string | number;
  change?: number;
  prefix?: string;
  suffix?: string;
  tooltip?: string;
}

export interface TransactionPoint {
  time: string;
  transactions: number;
  revenue: number;
}

export interface Campaign {
  id: number;
  name: string;
  days_required: number;
  min_amount: number;
  participants: number;
  completed: number;
}

export interface LeaderboardEntry {
  user_id: string;
  progress: number;
  total: number;
  last_visit: string;
}

export interface CouponItem {
  code: string;
  type: 'percent' | 'fixed' | 'buyXgetY';
  value: number;
  used: number;
  status: 'active' | 'expired';
}

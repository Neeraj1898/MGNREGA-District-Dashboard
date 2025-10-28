
export type Language = 'en' | 'hi';

export type KpiName = 'beneficiaries' | 'workdays' | 'wagePaid';

export enum KpiStatus {
  Good = 'good',
  Warning = 'warning',
  NeedsAttention = 'needsAttention',
}

export interface MonthlyData {
  year: number;
  month: number;
  beneficiaries: number;
  workdays: number;
  wagePaid: number; // in crores
}

export interface District {
  id: string;
  name_en: string;
  name_hi: string;
}

export interface DistrictData {
  lastUpdatedAt: string;
  currentMonthData: Omit<MonthlyData, 'year' | 'month'>;
  historicalData: MonthlyData[];
}

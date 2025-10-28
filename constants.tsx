import React from 'react';
import { District, DistrictData, KpiName, Language, MonthlyData } from './types';

// ICONS (as JSX elements)
// Fix: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
export const Icons: { [key: string]: React.ReactElement } = {
  Users: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" /></svg>,
  Shovel: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm12 3a1 1 0 10-2 0v.5a.5.5 0 01-1 0V7a1 1 0 10-2 0v.5a.5.5 0 01-1 0V7a1 1 0 10-2 0v.5a.5.5 0 01-1 0V7a1 1 0 10-2 0v.5a.5.5 0 01-.5.5H5a.5.5 0 010-1h.5a.5.5 0 01.5-.5V7a1 1 0 10-2 0v2a1 1 0 102 0V8.5a.5.5 0 011 0V9a1 1 0 102 0V8.5a.5.5 0 011 0V9a1 1 0 102 0V8.5a.5.5 0 011 0V9a1 1 0 102 0V7z" clipRule="evenodd" /></svg>,
  Rupee: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 00-1.134.635c-.328.328-.539.78-.539 1.282 0 .502.211.954.54 1.282.328.328.78.539 1.282.539.502 0 .954-.211 1.282-.54.328-.328.539-.78.539-1.282v-1.698c.22.07.408.164.567.267C11.833 7.828 12 8.398 12 9c0 1.105-.895 2-2 2s-2-.895-2-2c0-.602.167-1.172.433-1.582z" /><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.743.518.75.75 0 10.471 1.353 3.035 3.035 0 011.272-.375V15a1 1 0 102 0V8.118a3.035 3.035 0 011.272.375.75.75 0 10.471-1.353A4.535 4.535 0 0011 5.092V5z" clipRule="evenodd" /></svg>,
  Location: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>,
  Back: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>,
  Question: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>,
  Audio: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414z" clipRule="evenodd" /></svg>,
  TrendUp: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 7a1 1 0 11-2 0 1 1 0 012 0zm-4 4a1 1 0 100 2h8a1 1 0 100-2H8z" clipRule="evenodd" /><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM5.5 10a.5.5 0 01.5-.5h8a.5.5 0 010 1H6a.5.5 0 01-.5-.5z" /><path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L10 12.586l3.293-3.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>,
  TrendDown: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.707-10.293a1 1 0 00-1.414-1.414l-4 4a1 1 0 000 1.414l4 4a1 1 0 001.414-1.414L8.414 11H14a1 1 0 100-2H8.414l2.293-2.293z" clipRule="evenodd" /></svg>,
}

// MOCK DATA
export const DISTRICTS: District[] = [
  { id: 'LKO', name_en: 'Lucknow', name_hi: 'लखनऊ' },
  { id: 'VNS', name_en: 'Varanasi', name_hi: 'वाराणसी' },
  { id: 'AGR', name_en: 'Agra', name_hi: 'आगरा' },
  { id: 'KNP', name_en: 'Kanpur', name_hi: 'कानपुर' },
];

const generateHistoricalData = (base: Omit<MonthlyData, 'year' | 'month'>): MonthlyData[] => {
  const data: MonthlyData[] = [];
  const now = new Date();
  for (let i = 12; i > 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    data.push({
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      beneficiaries: Math.floor(base.beneficiaries * (0.8 + Math.random() * 0.4)),
      workdays: Math.floor(base.workdays * (0.8 + Math.random() * 0.4)),
      wagePaid: parseFloat((base.wagePaid * (0.8 + Math.random() * 0.4)).toFixed(2)),
    });
  }
  return data;
};

export const DISTRICT_DATA: { [key: string]: DistrictData } = {
  'LKO': {
    lastUpdatedAt: '2024-07-28',
    currentMonthData: { beneficiaries: 125000, workdays: 2500000, wagePaid: 75.5 },
    historicalData: generateHistoricalData({ beneficiaries: 120000, workdays: 2400000, wagePaid: 72.0 }),
  },
  'VNS': {
    lastUpdatedAt: '2024-07-28',
    currentMonthData: { beneficiaries: 95000, workdays: 1800000, wagePaid: 50.2 },
    historicalData: generateHistoricalData({ beneficiaries: 98000, workdays: 1900000, wagePaid: 52.0 }),
  },
  'AGR': {
    lastUpdatedAt: '2024-07-27',
    currentMonthData: { beneficiaries: 155000, workdays: 3100000, wagePaid: 92.8 },
    historicalData: generateHistoricalData({ beneficiaries: 150000, workdays: 3000000, wagePaid: 90.0 }),
  },
  'KNP': {
    lastUpdatedAt: '2024-07-28',
    currentMonthData: { beneficiaries: 110000, workdays: 2200000, wagePaid: 66.0 },
    historicalData: generateHistoricalData({ beneficiaries: 115000, workdays: 2300000, wagePaid: 68.0 }),
  },
};

export const STATE_AVERAGES = {
  beneficiaries: 115000,
  workdays: 2300000,
  wagePaid: 68.0,
};

// TRANSLATIONS
type Translation = {
    [key: string]: { [lang in Language]: string };
};
export const TRANSLATIONS: Translation = {
    appTitle: { en: 'MGNREGA Dashboard', hi: 'मनरेगा डैशबोर्ड' },
    selectDistrict: { en: 'Select Your District', hi: 'अपना जिला चुनें' },
    useMyLocation: { en: 'Use My Location', hi: 'मेरी लोकेशन का उपयोग करें' },
    backToDistricts: { en: 'All Districts', hi: 'सभी जिले' },
    lastUpdated: { en: 'Last Updated', hi: 'आखरी अपडेट' },
    peopleBenefited: { en: 'People Benefited', hi: 'लाभान्वित लोग' },
    workdaysGenerated: { en: 'Workdays Generated', hi: 'कार्यदिवस उत्पन्न हुए' },
    wagePaid: { en: 'Wages Paid (in Cr)', hi: 'मजदूरी भुगतान (करोड़ में)' },
    compareWithState: { en: 'Compare with State', hi: 'राज्य से तुलना करें' },
    district: { en: 'District', hi: 'जिला' },
    stateAverage: { en: 'State Average', hi: 'राज्य औसत' },
    trendLast12Months: { en: 'Trend (Last 12 Months)', hi: 'ट्रेंड (पिछले 12 महीने)' },
    monthlyHistory: { en: 'Monthly History', hi: 'मासिक इतिहास' },
    howToAct: { en: 'How to Act?', hi: 'क्या करें?' },
    helpline: { en: 'Local Helpline', hi: 'स्थानीय हेल्पलाइन' },
    blockOffice: { en: 'Nearest Block Office', hi: 'नजदीकी ब्लॉक ऑफिस' },
    complaintStep1: { en: 'Call the helpline number.', hi: 'हेल्पलाइन नंबर पर कॉल करें।'},
    complaintStep2: { en: 'Tell them your issue.', hi: 'उन्हें अपनी समस्या बताएं।'},
    complaintStep3: { en: 'Get a complaint number.', hi: 'शिकायत संख्या प्राप्त करें।'},
    highContrast: { en: 'High Contrast', hi: 'उच्च कंट्रास्ट' },
    audioNarration: { en: 'Audio Narration', hi: 'ऑडियो कथन' },
    kpiBeneficiariesDesc: { en: 'Number of people who got work this month.', hi: 'इस महीने काम पाने वाले लोगों की संख्या।' },
    kpiWorkdaysDesc: { en: 'Total days of work provided this month.', hi: 'इस महीने प्रदान किए गए काम के कुल दिन।' },
    kpiWagePaidDesc: { en: 'Total money paid to workers this month.', hi: 'इस महीने श्रमिकों को भुगतान किया गया कुल पैसा।' },
    locating: { en: 'Finding your location...', hi: 'आपकी लोकेशन ढूंढी जा रही है...'},
    locationError: { en: 'Could not find location. Please select manually.', hi: 'लोकेशन नहीं मिली। कृपया मैन्युअल रूप से चुनें।'},
};

// Fix: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
export const KPI_CONFIG: { [key in KpiName]: { icon: React.ReactElement, audio: string } } = {
  beneficiaries: { icon: Icons.Users, audio: '/audio/beneficiaries.mp3' },
  workdays: { icon: Icons.Shovel, audio: '/audio/workdays.mp3' },
  wagePaid: { icon: Icons.Rupee, audio: '/audio/wagepaid.mp3' },
};
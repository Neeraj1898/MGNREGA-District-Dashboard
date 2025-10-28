
import React, { useState } from 'react';
import { District, DistrictData, KpiName, Language } from '../types';
import { TRANSLATIONS, STATE_AVERAGES, Icons } from '../constants';
import KpiCard from './KpiCard';
import SparklineChart from './SparklineChart';

interface DashboardProps {
  district: District;
  districtData: DistrictData;
  language: Language;
  highContrast: boolean;
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ district, districtData, language, highContrast, onBack }) => {
  const [activeKpi, setActiveKpi] = useState<KpiName>('beneficiaries');
  const [compareState, setCompareState] = useState(false);

  const t = (key: string) => TRANSLATIONS[key][language];

  const cardBg = highContrast ? 'bg-gray-800' : 'bg-white';
  const textSecondary = highContrast ? 'text-gray-300' : 'text-gray-500';
  const buttonActiveBg = highContrast ? 'bg-yellow-400 text-black' : 'bg-blue-600 text-white';
  const buttonInactiveBg = highContrast ? 'bg-gray-700' : 'bg-gray-200';
  
  const kpiNames: KpiName[] = ['beneficiaries', 'workdays', 'wagePaid'];

  const monthNames = language === 'en' 
    ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    : ["जन", "फ़र", "मार्च", "अप्रै", "मई", "जून", "जुला", "अग", "सितं", "अक्टू", "नवं", "दिसं"];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-lg font-semibold hover:text-blue-500">
          {Icons.Back}
          <span className="ml-2">{t('backToDistricts')}</span>
        </button>
        <div className="text-right">
          <h2 className="text-3xl md:text-4xl font-bold">
            {language === 'hi' ? district.name_hi : district.name_en}
          </h2>
          <p className={`text-md ${textSecondary}`}>{t('lastUpdated')}: {new Date(districtData.lastUpdatedAt).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-GB')}</p>
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpiNames.map(kpi => (
          <KpiCard
            key={kpi}
            kpiName={kpi}
            value={districtData.currentMonthData[kpi]}
            language={language}
            highContrast={highContrast}
          />
        ))}
      </div>
      
      {/* Sparkline Chart Section */}
      <div className={`p-6 rounded-2xl shadow-lg ${cardBg}`}>
        <div className="flex flex-wrap gap-2 mb-4">
            {kpiNames.map(kpi => (
                <button
                    key={kpi}
                    onClick={() => setActiveKpi(kpi)}
                    className={`px-4 py-2 text-sm font-semibold rounded-full ${activeKpi === kpi ? buttonActiveBg : buttonInactiveBg}`}
                >
                    {t(kpi === 'beneficiaries' ? 'peopleBenefited' : kpi === 'workdays' ? 'workdaysGenerated' : 'wagePaid')}
                </button>
            ))}
        </div>
        <SparklineChart data={districtData.historicalData} dataKey={activeKpi} language={language}/>
        
        <div className="mt-4 flex items-center">
            <label className="flex items-center cursor-pointer">
                <div className="relative">
                <input type="checkbox" className="sr-only" checked={compareState} onChange={() => setCompareState(!compareState)} />
                <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${compareState ? 'transform translate-x-full bg-blue-500' : ''}`}></div>
                </div>
                <div className="ml-3 font-semibold">{t('compareWithState')}</div>
            </label>
        </div>

        {compareState && (
            <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                <div>
                    <p className="text-2xl font-bold">{districtData.currentMonthData[activeKpi].toLocaleString('en-IN')}</p>
                    <p className={`${textSecondary}`}>{t('district')}</p>
                </div>
                <div>
                    <p className="text-2xl font-bold">{STATE_AVERAGES[activeKpi].toLocaleString('en-IN')}</p>
                    <p className={`${textSecondary}`}>{t('stateAverage')}</p>
                </div>
            </div>
        )}
      </div>

      {/* Monthly History Timeline */}
      <div className={`p-6 rounded-2xl shadow-lg ${cardBg}`}>
        <h3 className="text-2xl font-bold mb-4">{t('monthlyHistory')}</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {districtData.historicalData.slice().reverse().map((monthData, index) => (
            <div key={index} className={`p-4 rounded-lg flex justify-between items-center ${highContrast ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <p className="font-bold text-lg">{monthNames[monthData.month - 1]} {monthData.year}</p>
              <div className="flex space-x-4 text-sm text-right">
                <div className="flex items-center">
                  <span className="mr-1">{Icons.Users}</span> {monthData.beneficiaries.toLocaleString('en-IN')}
                </div>
                <div className="flex items-center">
                  <span className="mr-1">{Icons.Shovel}</span> {monthData.workdays.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grievance & How to Act */}
      <div className={`p-6 rounded-2xl shadow-lg ${cardBg}`}>
        <h3 className="text-2xl font-bold mb-4 text-center">{t('howToAct')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
          <div className={`${highContrast ? 'bg-gray-700' : 'bg-blue-50'} p-4 rounded-lg`}>
            <p className="font-bold text-lg">{t('helpline')}</p>
            <p className="text-3xl font-bold text-blue-600">1800-180-5999</p>
          </div>
          <div className={`${highContrast ? 'bg-gray-700' : 'bg-green-50'} p-4 rounded-lg`}>
            <p className="font-bold text-lg">{t('blockOffice')}</p>
            <p className="text-xl">{t('district')} B.D.O Office</p>
          </div>
        </div>
        <div className="mt-6 space-y-3">
            <div className="flex items-center"><span className="text-2xl font-bold mr-3 bg-gray-300 text-black rounded-full h-8 w-8 flex items-center justify-center">1</span><p>{t('complaintStep1')}</p></div>
            <div className="flex items-center"><span className="text-2xl font-bold mr-3 bg-gray-300 text-black rounded-full h-8 w-8 flex items-center justify-center">2</span><p>{t('complaintStep2')}</p></div>
            <div className="flex items-center"><span className="text-2xl font-bold mr-3 bg-gray-300 text-black rounded-full h-8 w-8 flex items-center justify-center">3</span><p>{t('complaintStep3')}</p></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

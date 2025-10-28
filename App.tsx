
import React, { useState, useCallback } from 'react';
import { Language } from './types';
import { TRANSLATIONS, DISTRICTS, DISTRICT_DATA, Icons } from './constants';
import DistrictSelector from './components/DistrictSelector';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('hi');
  const [highContrast, setHighContrast] = useState(false);
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(null);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'hi' : 'en'));
  };

  const toggleContrast = () => {
    setHighContrast(prev => !prev);
  };
  
  const handleSelectDistrict = useCallback((id: string) => {
    setSelectedDistrictId(id);
  }, []);

  const handleBack = useCallback(() => {
    setSelectedDistrictId(null);
  }, []);

  const t = (key: string) => TRANSLATIONS[key][language];

  const selectedDistrict = selectedDistrictId ? DISTRICTS.find(d => d.id === selectedDistrictId) : null;
  const districtData = selectedDistrictId ? DISTRICT_DATA[selectedDistrictId] : null;

  const appBg = highContrast ? 'bg-black' : 'bg-gray-100';
  const textPrimary = highContrast ? 'text-yellow-300' : 'text-gray-800';
  const headerBg = highContrast ? 'bg-gray-900' : 'bg-white';
  
  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${appBg} ${textPrimary}`}>
      <header className={`p-4 shadow-md flex justify-between items-center sticky top-0 z-10 ${headerBg}`}>
        <h1 className="text-xl md:text-2xl font-bold">
            {t('appTitle')}
        </h1>
        <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-2 text-lg font-semibold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {language === 'en' ? 'हिन्दी' : 'English'}
            </button>
            <button
                onClick={toggleContrast}
                title={t('highContrast')}
                className={`p-2 rounded-full ${highContrast ? 'bg-yellow-300 text-black' : 'bg-gray-200'}`}
            >
                A
            </button>
        </div>
      </header>

      <main className="p-4 md:p-6">
        {selectedDistrict && districtData ? (
          <Dashboard 
            district={selectedDistrict}
            districtData={districtData}
            language={language}
            highContrast={highContrast}
            onBack={handleBack}
          />
        ) : (
          <DistrictSelector 
            onSelectDistrict={handleSelectDistrict}
            language={language}
            highContrast={highContrast}
          />
        )}
      </main>
    </div>
  );
};

export default App;

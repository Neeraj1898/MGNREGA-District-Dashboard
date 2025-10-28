
import React, { useState } from 'react';
import { Language } from '../types';
import { DISTRICTS, TRANSLATIONS, Icons } from '../constants';

interface DistrictSelectorProps {
  onSelectDistrict: (id: string) => void;
  language: Language;
  highContrast: boolean;
}

const DistrictSelector: React.FC<DistrictSelectorProps> = ({ onSelectDistrict, language, highContrast }) => {
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  const t = (key: string) => TRANSLATIONS[key][language];

  const handleUseLocation = () => {
    setIsLocating(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        // In a real app, you would send lat/lon to a backend to find the district.
        // Here we'll just simulate finding a district.
        setTimeout(() => {
          setIsLocating(false);
          onSelectDistrict(DISTRICTS[0].id); // Default to first district for demo
        }, 1500);
      },
      (error) => {
        setIsLocating(false);
        setLocationError(t('locationError'));
        console.error("Geolocation error:", error);
      },
      { timeout: 10000 }
    );
  };

  const cardBg = highContrast ? 'bg-gray-800' : 'bg-white';
  const textSecondary = highContrast ? 'text-gray-300' : 'text-gray-600';
  const hoverBg = highContrast ? 'hover:bg-gray-700' : 'hover:bg-gray-100';

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-6">{t('selectDistrict')}</h2>
      
      <div className={`rounded-xl shadow-lg p-6 mb-8 ${cardBg}`}>
        <button
          onClick={handleUseLocation}
          disabled={isLocating}
          className="w-full flex items-center justify-center text-xl font-bold bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105 disabled:bg-blue-400 disabled:cursor-wait"
        >
          {Icons.Location}
          <span className="ml-3">{isLocating ? t('locating') : t('useMyLocation')}</span>
        </button>
        {locationError && <p className="text-red-500 text-center mt-4">{locationError}</p>}
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 gap-4`}>
        {DISTRICTS.map((district) => (
          <button
            key={district.id}
            onClick={() => onSelectDistrict(district.id)}
            className={`p-6 text-2xl font-semibold text-center rounded-lg shadow-md transition-all transform hover:shadow-xl hover:-translate-y-1 ${cardBg} ${textSecondary} ${hoverBg}`}
          >
            {language === 'hi' ? district.name_hi : district.name_en}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DistrictSelector;

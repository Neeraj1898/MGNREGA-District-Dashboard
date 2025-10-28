
import React from 'react';
import { KpiName, KpiStatus, Language } from '../types';
import { KPI_CONFIG, STATE_AVERAGES, TRANSLATIONS, Icons } from '../constants';
import { useAudio } from '../hooks/useAudio';

interface KpiCardProps {
  kpiName: KpiName;
  value: number;
  highContrast: boolean;
  language: Language;
}

const getKpiStatus = (value: number, average: number): KpiStatus => {
  const ratio = value / average;
  if (ratio > 1.1) return KpiStatus.Good;
  if (ratio < 0.9) return KpiStatus.NeedsAttention;
  return KpiStatus.Warning;
};

const formatNumber = (num: number, kpiName: KpiName) => {
    if (kpiName === 'wagePaid') {
        return num.toLocaleString('en-IN');
    }
    return new Intl.NumberFormat('hi-IN').format(num);
};

const AudioTooltip: React.FC<{ audioSrc: string, tooltipText: string }> = ({ audioSrc, tooltipText }) => {
    const [playing, playAudio] = useAudio(audioSrc);
    // In a real implementation with valid audio files, this would play sound.
    // We also show a title attribute for desktop hover.
    return (
        <button 
            onClick={(e) => { e.stopPropagation(); playAudio(); }} 
            className="absolute top-2 right-2 text-gray-400 hover:text-blue-500 focus:outline-none"
            title={tooltipText}
        >
            {Icons.Question}
        </button>
    );
};


const KpiCard: React.FC<KpiCardProps> = ({ kpiName, value, highContrast, language }) => {
  const stateAverage = STATE_AVERAGES[kpiName];
  const status = getKpiStatus(value, stateAverage);
  const config = KPI_CONFIG[kpiName];

  const statusColors: { [key in KpiStatus]: string } = {
    [KpiStatus.Good]: highContrast ? 'border-green-400' : 'bg-green-100',
    [KpiStatus.Warning]: highContrast ? 'border-yellow-400' : 'bg-yellow-100',
    [KpiStatus.NeedsAttention]: highContrast ? 'border-red-400' : 'bg-red-100',
  };
  
  const statusBandColors: { [key in KpiStatus]: string } = {
    [KpiStatus.Good]: 'bg-green-500',
    [KpiStatus.Warning]: 'bg-yellow-500',
    [KpiStatus.NeedsAttention]: 'bg-red-500',
  };

  const textColor = highContrast ? 'text-white' : 'text-gray-900';
  const labelColor = highContrast ? 'text-gray-300' : 'text-gray-700';
  const cardBase = highContrast ? `bg-gray-800 border-2 ${statusColors[status]}` : `bg-white ${statusColors[status]}`;

  const kpiLabelKey = {
    beneficiaries: 'peopleBenefited',
    workdays: 'workdaysGenerated',
    wagePaid: 'wagePaid'
  }[kpiName];

  const tooltipTextKey = {
    beneficiaries: 'kpiBeneficiariesDesc',
    workdays: 'kpiWorkdaysDesc',
    wagePaid: 'kpiWagePaidDesc'
  }[kpiName];

  return (
    <div className={`relative rounded-2xl shadow-lg overflow-hidden flex flex-col items-center justify-center p-6 text-center transition-all duration-300 transform hover:scale-105 ${cardBase}`}>
      <div className={`absolute top-0 left-0 right-0 h-2 ${statusBandColors[status]}`}></div>
      <AudioTooltip audioSrc={config.audio} tooltipText={TRANSLATIONS[tooltipTextKey][language]} />
      
      <div className="mb-4 text-gray-500">{config.icon}</div>
      <p className={`text-4xl md:text-5xl font-bold tracking-tighter ${textColor}`}>
        {formatNumber(value, kpiName)}
      </p>
      <p className={`text-lg font-semibold mt-2 ${labelColor}`}>
        {TRANSLATIONS[kpiLabelKey][language]}
      </p>
    </div>
  );
};

export default KpiCard;

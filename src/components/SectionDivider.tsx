import React from 'react';
import { LaconiqLogo } from './LaconiqLogo';

interface SectionDividerProps {
  surface?: 'dark' | 'light';
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ surface = 'dark' }) => {
  const lineColor = surface === 'dark' ? 'bg-[#334155]/70' : 'bg-slate-200';
  const badgeBg = surface === 'dark' ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="relative flex items-center justify-center py-2">
        <div className={`w-full h-px ${lineColor}`} />
        <div className={`absolute px-4 ${badgeBg}`}>
          <LaconiqLogo variant="logogram" size={28} />
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import logogramUrl from '../assets/images/laconiq-logogram.png';
import logotypeUrl from '../assets/images/laconiq-logotype.png';

interface LaconiqLogoProps {
  variant?: 'full' | 'logogram' | 'typegram';
  className?: string;
  size?: number;
}

export const LaconiqLogo: React.FC<LaconiqLogoProps> = ({
  variant = 'full',
  className = '',
  size,
}) => {
  const iconSize = size ?? (variant === 'full' ? 34 : 28);

  const Logogram = (
    <img
      src={logogramUrl}
      alt=""
      aria-hidden="true"
      style={{ height: iconSize, width: 'auto' }}
      className="shrink-0 select-none"
      draggable={false}
    />
  );

  const Logotype = (
    <img
      src={logotypeUrl}
      alt="LACONIQ"
      className="h-[18px] w-auto shrink-0 select-none"
      draggable={false}
    />
  );

  if (variant === 'logogram') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        {Logogram}
      </span>
    );
  }

  if (variant === 'typegram') {
    return (
      <span className={`inline-flex items-center shrink-0 ${className}`}>{Logotype}</span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {Logogram}
      {Logotype}
    </span>
  );
};

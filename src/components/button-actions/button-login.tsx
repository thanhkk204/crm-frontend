'use client';

import type { ButtonHTMLAttributes } from 'react';
import React from 'react';
import { cn } from '@/utils/cn';

type LoginButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  text?: string;
  className?: string;
  highlightPercentage?: number; // Phần trăm highlight từ 0-100
};

export const LoginButton: React.FC<LoginButtonProps> = ({
  className = '',
  children,
  highlightPercentage = 50, // Mặc định là 35%
  disabled,
  ...restProps
}) => {
  return (
    <button
      className={cn(
        `relative h-12 overflow-hidden rounded-md text-white font-bold px-4`,
        disabled && 'opacity-50 pointer-events-none',
        className,
      )}
      type="button"
      disabled={disabled}
      {...restProps}
    >
      {/* Blue background */}
      <div className="absolute inset-0 bg-blue-800"></div>

      {/* Orange diagonal section */}
      <div
        className="absolute right-0 top-0 w-1/6 h-full bg-orange-400"
        style={{
          clipPath: `polygon(${highlightPercentage}% 0, 100% 0, 100% 100%, 0 100%)`,
        }}
      >
      </div>

      {/* Text centered on button */}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

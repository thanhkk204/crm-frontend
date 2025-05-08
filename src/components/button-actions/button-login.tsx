'use client';

import React from 'react';

type LoginButtonProps = {
  text?: string;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
  highlightPercentage?: number; // Phần trăm highlight từ 0-100
  [key: string]: any;
};

export const LoginButton: React.FC<LoginButtonProps> = ({
  onClick,
  className = '',
  children,
  highlightPercentage = 50, // Mặc định là 35%
  ...restProps
}) => {
  return (
    <button
      onClick={onClick}
      className={`relative h-12 overflow-hidden rounded-md text-white font-bold ${className} px-4`}
      type="button"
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

'use client';

import React from 'react';

type DecorativeCircleProps = {
  className: string;
};

export const DecorativeCircle: React.FC<DecorativeCircleProps> = ({
  className,
}) => (
  <div
    className={`rounded-full bg-gradient-to-t from-[#FF9500] to-[#FFC76B] absolute ${className}`}
  />
);

export const DecorativeElements: React.FC = () => (
  <>
    <DecorativeCircle className="w-[200px] h-[200px] top-5 -right-[110px]" />
    <DecorativeCircle className="w-[150px] h-[150px] bottom-20 -left-[90px]" />
  </>
);

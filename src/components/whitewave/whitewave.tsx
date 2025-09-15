import Image from 'next/image';
import React from 'react';
import { imagePath } from '@/configs/image-path';

type WhiteWaveProps = {
  className?: string;
  position?: 'top' | 'bottom' | 'both';
};

export const WhiteWave: React.FC<WhiteWaveProps> = ({
  className = '',
  position = 'both',
}) => {
  return (
    <div className={`${className}`}>
      {/* Phần sóng dưới cùng */}
      {(position === 'bottom' || position === 'both') && (
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <Image
            src={imagePath.whitewave}
            alt="Bottom Wave"
            width={1440}
            height={520}
            className="w-full h-auto"
            draggable={false}
            priority
          />
        </div>
      )}
    </div>
  );
};

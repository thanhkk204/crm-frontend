/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import type { FieldRatingValue } from '@/types/record-fields/FieldMetadata';
import { IconStar } from '@/components/icons';
import { RATING_VALUES } from '@/types/record-fields/FieldMetadata';
import { cn } from '@/utils/cn';
import { useState } from 'react';

type RatingInputProps = {
  onChange?: (newValue: FieldRatingValue) => void;
  value: FieldRatingValue;
  readonly?: boolean;
};

export const RatingDisplay = ({
  onChange,
  value,
  readonly,
}: RatingInputProps) => {
  const [hoveredValue, setHoveredValue] = useState<FieldRatingValue>(null);

  const currentValue = hoveredValue ?? value;

  const selectedIndex
    = currentValue !== null ? RATING_VALUES.indexOf(currentValue) : -1;

  const canClick = !readonly;

  const handleClick = (newValue: FieldRatingValue) => {
    if (!canClick) {
      return;
    }
    if (newValue === value) {
      setHoveredValue(null);
    } else {
      onChange?.(newValue);
    }
  };

  return (
    <div
      className="flex items-center gap-1"
      role="slider"
      aria-label="Rating"
      aria-valuemax={RATING_VALUES.length}
      aria-valuemin={1}
      aria-valuenow={selectedIndex + 1}
      tabIndex={0}
    >
      {RATING_VALUES.map((value, index) => {
        const isActive = index <= selectedIndex;

        return (
          <div
            className={cn(
              'inline-flex',
              isActive ? 'text-666666' : 'text-[#ebebeb]',
            )}
            key={index}
            onClick={() => handleClick(value)}
            onMouseEnter={readonly ? undefined : () => setHoveredValue(value)}
            onMouseLeave={readonly ? undefined : () => setHoveredValue(null)}
          >
            <IconStar size={16} fill={isActive ? '#666666' : '#ebebeb'} />
          </div>
        );
      })}
    </div>
  );
};

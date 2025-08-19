import type { FilterChip } from '../types/customer-list-types';
import { Button } from '@/components/shadcn-ui/button';
import React from 'react';

type FilterChipsProps = {
  chips: FilterChip[];
  showAdvanced: boolean;
  onToggleAdvanced: () => void;
};

export const FilterChips: React.FC<FilterChipsProps> = ({
  chips,
  onToggleAdvanced,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <Button
        variant="outline"
        onClick={onToggleAdvanced}
        className="shrink-0"
      >
        Bộ lọc nâng cao
      </Button>

      <div className="flex items-center gap-2 overflow-x-auto min-w-0 flex-1">
        {chips.map(chip => (
          <span
            key={chip.label}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
          >
            {chip.label}
          </span>
        ))}
      </div>
    </div>
  );
};

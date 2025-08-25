import type { FilterChip } from '../types/customer-list-types';
import React from 'react';
import { FiFilter } from 'react-icons/fi';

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
      <button
        onClick={onToggleAdvanced}
        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        type="button"
      >
        <FiFilter className="w-4 h-4" />
        <span>Bộ lọc nâng cao</span>
      </button>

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

import type { FC } from 'react';

type FilterDropdownProps = {
  options: string[];
};

const FilterDropdown: FC<FilterDropdownProps> = ({ options }) => {
  return (
    <select className="border rounded-md py-2 px-3">
      {options.map(option => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
};

export default FilterDropdown;

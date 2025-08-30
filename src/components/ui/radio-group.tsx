'use client';

import * as React from 'react';

type RadioGroupProps = {
  options: { label: string; value: string }[];
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export function RadioGroup({
  options,
  defaultValue,
  onValueChange,
  className,
}: RadioGroupProps) {
  const [selectedValue, setSelectedValue] = React.useState(defaultValue);

  const handleChange = (value: string) => {
    setSelectedValue(value);
    onValueChange?.(value);
  };

  return (
    <div className={className}>
      {options.map(option => (
        <div key={option.value} className="flex items-center space-x-2">
          <input
            type="radio"
            id={option.value}
            value={option.value}
            checked={selectedValue === option.value}
            onChange={() => handleChange(option.value)}
            className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label
            htmlFor={option.value}
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-60"
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
}

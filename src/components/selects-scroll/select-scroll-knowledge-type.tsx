'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { optionsTypeKnowledge } from '@/configs/options/chatbot';
import { SelectField } from '../custom-fields/select-field';

export const SelectScrollKnowledgeType = <T extends boolean,>({
  name = 'type',
  label = 'Loại tri thức',
  placeholder = 'Chọn loại tri thức',
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      label={label}
      placeholder={placeholder}
      options={optionsTypeKnowledge}
      {...props}
    />
  );
};

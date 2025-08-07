'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { optionsAccessLevelKnowledge } from '@/configs/options/chatbot';
import { SelectField } from '../custom-fields/select-field';

export const SelectScrollKnowledgeAccessLevel = <T extends boolean,>({
  name = 'accessLevel',
  label = 'Mức độ truy cập',
  placeholder = 'Chọn mức độ truy cập',
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      label={label}
      placeholder={placeholder}
      options={optionsAccessLevelKnowledge}
      {...props}
    />
  );
};

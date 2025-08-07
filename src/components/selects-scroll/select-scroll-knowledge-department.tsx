'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { optionsDepartmentKnowledge } from '@/configs/options/chatbot';
import { SelectField } from '../custom-fields/select-field';

export const SelectScrollKnowledgeDepartment = <T extends boolean,>({
  name = 'department',
  label = 'Phòng bạn',
  placeholder = 'Chọn phòng ban',
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      name={name}
      label={label}
      placeholder={placeholder}
      options={optionsDepartmentKnowledge}
      {...props}
    />
  );
};

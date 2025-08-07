'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { optionsTagsKnowledge } from '@/configs/options/chatbot';
import { SelectField } from '../custom-fields/select-field';

export const SelectScrollKnowledgeTags = ({
  name = 'tags',
  label = 'Từ khóa',
  placeholder = 'Chọn từ khóa',
  isMulti,
  ...props
}: SelectScrollBaseProps<true>) => {
  return (
    <SelectField<true>
      name={name}
      label={label}
      placeholder={placeholder}
      options={optionsTagsKnowledge}
      isMulti={isMulti ?? true}
      {...props}
    />
  );
};

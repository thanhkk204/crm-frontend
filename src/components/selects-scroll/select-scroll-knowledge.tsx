'use client';
import type { SelectScrollBaseProps } from '@/types/default';
import { useGetKnowledgeBasesQuery } from '@/generated/graphql';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';

export const SelectScrollKnowledge = <T extends boolean>({
  name = 'knowledgeBaseIds',
  label = 'Kho kiến thức',
  placeholder = 'Chọn kho kiến thức',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data: dataKnowledgeBases } = useGetKnowledgeBasesQuery();

  const options = useMemo(() => {
    return (dataKnowledgeBases?.knowledgeBases?.edges ?? [])?.map(
      ({ node: knowled }) => {
        return {
          label: knowled?.name ?? '',
          value: knowled?.id,
          originValue: knowled,
        };
      },
    );
  }, [dataKnowledgeBases]);

  return (
    <SelectField
      name={name}
      label={label}
      placeholder={placeholder}
      options={options}
      {...props}
    />
  );
};

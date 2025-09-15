import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { useGetAiProvidersQuery } from '@/generated/graphql';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollChatbotProvider = <T extends boolean>({
  label = 'Nhà cung cấp',
  name = 'provider',
  placeholder = 'Chọn nhà cung cấp',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data } = useGetAiProvidersQuery();
  const options = useMemo(() => {
    return (data?.aiProviders?.edges ?? [])?.map((provider): IOptionSelect => {
      const currentItem = provider?.node;
      return {
        value: currentItem?.id,
        label: currentItem?.name ?? '',
        originValue: currentItem,
      };
    });
  }, [data]);

  return (
    <SelectField
      label={label}
      name={name}
      placeholder={placeholder}
      options={options}
      {...props}
    />
  );
};

export default SelectScrollChatbotProvider;

import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { useFindManyOrderQuery } from '@/generated/graphql';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollOrder = <T extends boolean>({
  label = 'Đơn hàng',
  placeholder = 'Chọn đơn hàng',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data } = useFindManyOrderQuery();
  const options = useMemo(() => {
    return (data?.orders?.edges ?? [])?.map((role): IOptionSelect => {
      return {
        value: role?.node?.id,
        label: role?.node?.orderNumber ?? '',
        originValue: role,
      };
    });
  }, [data]);

  return (
    <SelectField
      options={options}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollOrder;

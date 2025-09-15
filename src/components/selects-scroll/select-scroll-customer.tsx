import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { useGetCustomersWithTiersAndBehaviorsQuery } from '@/generated/graphql';
import { joinFullName } from '@/utils/functions';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollCustomer = <T extends boolean>({
  label = 'Khách hàng',
  placeholder = 'Chọn khách hàng',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data } = useGetCustomersWithTiersAndBehaviorsQuery();
  const options = useMemo(() => {
    return (data?.getCustomersWithTiersAndBehaviors?.edges ?? [])?.map(
      (customer): IOptionSelect => {
        const current = customer?.node;
        return {
          value: current?.id,
          label: joinFullName({
            name: {
              firstName: current?.firstName,
              lastName: current?.lastName,
            },
          }),
          originValue: current,
          avatarUrl: current?.avatarUrl ?? '',
        };
      },
    );
  }, [data]);

  return (
    <SelectField
      options={options}
      {...props}
      label={label}
      placeholder={placeholder}
      renderItem={RenderWithAvatar}
      renderValue={RenderWithAvatar as any}
    />
  );
};

export default SelectScrollCustomer;

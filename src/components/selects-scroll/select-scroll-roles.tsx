import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useGetRolesQuery } from '@/generated/graphql';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollRoles = <T extends boolean,>({ ...props }: SelectScrollBaseProps<T>) => {
  const { data } = useGetRolesQuery();
  const options = useMemo(() => {
    return (data?.getRoles ?? [])?.map((role): IOptionSelect => {
      return {
        value: role?.id,
        label: role?.label ?? '',
        originValue: role,
      };
    });
  }, [data]);

  return (<SelectField options={options} {...props} />);
};

export default SelectScrollRoles;

import type { SelectScrollBaseProps } from '@/types/default';
import { useMemo } from 'react';
import { useFindManyProvincesQuery } from '@/generated/graphql';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollCity = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data: dataProvince } = useFindManyProvincesQuery({
    variables: {
      filter: {},
    },
  });

  const provincesSelectionData = useMemo(() => {
    return dataProvince?.provinces?.edges?.map(({ node: item }) => ({
      label: item?.name ?? '',
      value: item?.id ?? '',
    }));
  }, [dataProvince]);
  return (
    <SelectField
      name={name}
      options={provincesSelectionData || []}
      label={label}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default SelectScrollCity;

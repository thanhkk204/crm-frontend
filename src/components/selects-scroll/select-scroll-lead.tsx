import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { useFindManyLeadQuery } from '@/generated/graphql';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollLead = <T extends boolean>({
  name = 'modelId',
  placeholder = 'Chọn lead',
  label = 'Lead',
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data } = useFindManyLeadQuery({
    variables: {
      filter: {},
    },
  });
  const options = useMemo(() => {
    return (data?.leads?.edges ?? [])?.map(({ node: lead }): IOptionSelect => {
      return {
        value: lead?.id,
        label: lead?.name || '',
        originValue: lead,
        avatarUrl: lead?.avatarUrl ?? '',
      };
    });
  }, [data]);

  return (
    <SelectField
      name={name}
      options={options}
      placeholder={placeholder}
      label={label}
      renderItem={RenderWithAvatar}
      renderValue={RenderWithAvatar as any}
      {...props}
    />
  );
};

export default SelectScrollLead;

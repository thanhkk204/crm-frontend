import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useFindManyLeadQuery } from '@/generated/graphql';
import { joinFullName } from '@/utils/functions';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollLead = <T extends boolean,>({ name = 'modelId', placeholder = 'Chọn lead', label = 'Lead', ...props }: SelectScrollBaseProps<T>) => {
  const { data } = useFindManyLeadQuery();
  const options = useMemo(() => {
    return (data?.leads?.edges ?? [])?.map(({ node }): IOptionSelect => {
      return {
        value: node?.id,
        label: joinFullName({ name: {
          firstName: node?.firstName ?? '',
          lastName: node?.lastName ?? '',
        } }),
        originValue: node,
        avatarUrl: node?.avatarUrl ?? '',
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

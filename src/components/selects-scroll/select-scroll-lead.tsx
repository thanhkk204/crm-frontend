import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useFindManyLeadQuery } from '@/generated/graphql';
import { joinFullName } from '@/utils/functions';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithAvatar from '../custom-fields/select-field/render-with-avatar';

const SelectScrollLead = <T extends boolean,>({ name = 'modelId', placeholder = 'Chọn lead', label = 'Lead', ...props }: SelectScrollBaseProps<T>) => {
  const { data } = useFindManyLeadQuery({
    variables: {
      filter: {},
    },
  });
  const options = useMemo(() => {
    return (data?.leads?.edges ?? [])?.map(({ node: lead }): IOptionSelect => {
      return {
        value: lead?.id,
        label: joinFullName({
          name: {
            firstName: lead?.firstName ?? '',
            lastName: lead?.lastName ?? '',
          },
        }),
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

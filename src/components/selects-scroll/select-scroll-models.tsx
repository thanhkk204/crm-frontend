import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useMemo } from 'react';
import { useGetAiModelsQuery } from '@/generated/graphql';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollModels = <T extends boolean>({
  ...props
}: SelectScrollBaseProps<T>) => {
  const { data } = useGetAiModelsQuery();
  const options = useMemo(() => {
    return (data?.aiModels?.edges ?? [])?.map(
      ({ node: model }): IOptionSelect => {
        return {
          value: model?.id,
          label: model?.name ?? '',
          originValue: model,
        };
      },
    );
  }, [data]);

  return <SelectField options={options} {...props} />;
};

export default SelectScrollModels;

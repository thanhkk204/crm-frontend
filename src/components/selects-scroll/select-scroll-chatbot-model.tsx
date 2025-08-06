import type { SelectScrollBaseProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useGetAiModelsQuery } from '@/generated/graphql';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollChatbotModel = <T extends boolean,>({ ...props }: SelectScrollBaseProps<T>) => {
  const { data } = useGetAiModelsQuery();
  const options = useMemo(() => {
    return (data?.aiModels?.edges ?? [])?.map(({ node }): IOptionSelect => {
      return {
        value: node?.id,
        label: node?.name ?? '',
        originValue: node,
      };
    });
  }, [data]);

  return (<SelectField options={options} {...props} />);
};

export default SelectScrollChatbotModel;

import type { SelectScrollInitDataProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useListAllAiAgentsQuery } from '@/generated/graphql';
import { useEffect, useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollAgent = <T extends boolean>({
  onCompletedLoaded,
  ...props
}: SelectScrollInitDataProps<T>) => {
  const { data } = useListAllAiAgentsQuery();
  const options = useMemo(() => {
    return (data?.aiAgents?.edges ?? [])?.map(
      ({ node: item }): IOptionSelect => {
        return {
          value: item?.id,
          label: item?.name ?? '',
          originValue: item,
        };
      },
    );
  }, [data]);

  useEffect(() => {
    if (options) {
      onCompletedLoaded?.(options ?? []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  return <SelectField options={options} {...props} />;
};

export default SelectScrollAgent;

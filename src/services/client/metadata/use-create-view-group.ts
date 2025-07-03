import type { ViewField } from '@/generated/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useCreateDefault } from '../default/use-create-default';

export const useCreateViewGroup = () => {
  return useCreateDefault<ViewField>({
    objectNameSingular: CoreObjectNameSingular.ViewGroup,
  });
};

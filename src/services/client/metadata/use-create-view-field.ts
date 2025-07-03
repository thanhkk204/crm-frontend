import type { ViewField } from '@/generated/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useCreateDefault } from '../default/use-create-default';

export const useCreateViewField = () => {
  return useCreateDefault<ViewField>({
    objectNameSingular: CoreObjectNameSingular.ViewField,
  });
};

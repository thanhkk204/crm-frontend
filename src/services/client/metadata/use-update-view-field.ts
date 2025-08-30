import type { ViewField } from '@/generated/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useUpdateDefault } from '../default/use-update-default';

export const useUpdateViewField = () => {
  return useUpdateDefault<ViewField>({
    objectNameSingular: CoreObjectNameSingular.ViewField,
  });
};

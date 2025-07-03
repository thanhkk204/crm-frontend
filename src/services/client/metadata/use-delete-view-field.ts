import { CoreObjectNameSingular } from '@/types/graphql';
import { useDeleteDefault } from '../default/use-delete-default';

export const useDeleteViewField = () => {
  return useDeleteDefault({
    objectNameSingular: CoreObjectNameSingular.View,
  });
};

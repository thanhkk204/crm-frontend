import { OBJECTS_HARD } from '@/constants/object';
import { useDeleteDefault } from '../default/use-delete-default';

export const useDeleteOneOpportunities = () => {
  return useDeleteDefault({
    objectNameSingular: OBJECTS_HARD.OPPORTUNITIES as any,
  });
};

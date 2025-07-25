import { OBJECTS_HARD } from '@/constants/object';
import { useUpdateDefault } from '../default/use-update-default';

export const useUpdateOneOpportunities = () => {
  return useUpdateDefault({
    objectNameSingular: OBJECTS_HARD.OPPORTUNITIES as any,
  });
};

import { OBJECTS_HARD } from '@/constants/object';
import { useFindManyDefault } from '../default/use-find-many-default';

export const useFindManyOpportunities = () => {
  return useFindManyDefault({
    objectNameSingular: OBJECTS_HARD.OPPORTUNITIES,
    recordFilters: [],
  });
};

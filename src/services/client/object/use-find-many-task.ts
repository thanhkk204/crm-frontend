import { OBJECTS_HARD } from '@/constants/object';
import { useFindManyDefault } from '../default/use-find-many-default';

export const useFindManyTask = () => {
  return useFindManyDefault({
    objectNameSingular: OBJECTS_HARD.TASKS,
    recordFilters: [],
  });
};

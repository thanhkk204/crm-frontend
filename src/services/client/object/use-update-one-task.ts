import { OBJECTS_HARD } from '@/constants/object';
import { useUpdateDefault } from '../default/use-update-default';

export const useUpdateOneTask = () => {
  return useUpdateDefault({
    objectNameSingular: OBJECTS_HARD.TASKS as any,
  });
};

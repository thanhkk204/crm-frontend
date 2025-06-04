import { capitalize } from '@/utils/capitalize';

export const getObjectTypename = (objectNameSingular: string) => {
  return capitalize(objectNameSingular);
};

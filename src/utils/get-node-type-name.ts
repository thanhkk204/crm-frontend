import { capitalize } from '@/utils/capitalize';

export const getObjectTypename = (objectNameSingular: string) => {
  return capitalize(objectNameSingular);
};

export const getNodeTypename = (objectNameSingular: string) => {
  return capitalize(getObjectTypename(objectNameSingular));
};

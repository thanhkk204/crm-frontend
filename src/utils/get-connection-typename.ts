import { capitalize } from '@/utils/capitalize';
import { getObjectTypename } from '@/utils/get-node-type-name';

export const getConnectionTypename = (objectNameSingular: string) => {
  return `${capitalize(getObjectTypename(objectNameSingular))}Connection`;
};

import { capitalize } from 'lodash-es';
import { getObjectTypename } from '@/utils/get-object-typename';

export const getEdgeTypename = (objectNameSingular: string) => {
  return `${capitalize(getObjectTypename(objectNameSingular))}Edge`;
};

import { getObjectTypename } from '@/utils/get-object-typename';
import { capitalize } from 'lodash-es';

export const getEdgeTypename = (objectNameSingular: string) => {
  return `${capitalize(getObjectTypename(objectNameSingular))}Edge`;
};

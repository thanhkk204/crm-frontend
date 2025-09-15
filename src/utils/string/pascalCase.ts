import { camelCase } from 'lodash-es';
import { capitalize } from '@/utils/capitalize';

export const pascalCase = (str: string) => capitalize(camelCase(str));

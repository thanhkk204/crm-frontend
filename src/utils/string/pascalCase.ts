import { capitalize } from '@/utils/capitalize';
import { camelCase } from 'lodash-es';

export const pascalCase = (str: string) => capitalize(camelCase(str));

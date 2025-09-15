import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { isDefined } from '@/utils/isDefined';
import { JsonDisplay } from '../display/json-display';

export const JsonFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const defaultValue = fieldDefinition?.defaultValue;

  if (!isDefined(defaultValue)) {
    return <></>;
  }

  const value = JSON.stringify(defaultValue);

  return <JsonDisplay text={value} />;
};

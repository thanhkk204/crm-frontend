import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { isNonEmptyString } from '@sniptt/guards';
import TextDisplay from '../display/text-display';

export const FullNameFieldDisplay: FC<IFieldDisplay> = ({
  fieldDefinition,
}) => {
  const defaultValue = fieldDefinition?.defaultValue;
  const content = [defaultValue?.firstName, defaultValue?.lastName]
    .filter(isNonEmptyString)
    .join(' ');

  return <TextDisplay text={content} />;
};

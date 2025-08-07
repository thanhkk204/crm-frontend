import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { isNonEmptyString } from '@sniptt/guards';
import TextDisplay from '../display/text-display';

const AddressFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const defaultValue = fieldDefinition?.defaultValue;
  const content = [
    defaultValue?.addressStreet1,
    defaultValue?.addressStreet2,
    defaultValue?.addressCity,
    defaultValue?.addressCountry,
  ]
    .filter(isNonEmptyString)
    .join(', ');

  return (<TextDisplay text={content} />);
};

export default AddressFieldDisplay;

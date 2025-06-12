import type { FC } from 'react';
import { isNonEmptyString } from '@sniptt/guards';
import TextDisplay from './text-display';

type AddressFieldDisplayProps = {
  defaultValues?: any;
};

const AddressFieldDisplay: FC<AddressFieldDisplayProps> = ({ defaultValues }) => {
  const content = [
    defaultValues?.addressStreet1,
    defaultValues?.addressStreet2,
    defaultValues?.addressCity,
    defaultValues?.addressCountry,
  ]
    .filter(isNonEmptyString)
    .join(', ');

  return (<TextDisplay text={content} />);
};

export default AddressFieldDisplay;

import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { isNonEmptyString } from '@sniptt/guards';
import TextDisplay from '../display/text-display';

const AddressFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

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

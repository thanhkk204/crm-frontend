import { useFieldObjectSettingProvider } from '@/contexts/field-object-setting-provider';
import { RatingDisplay } from '../display/rating-display';

export const RatingFieldDisplay = () => {
  const { fieldDefinition: { defaultValue } } = useFieldObjectSettingProvider();

  return <RatingDisplay value={defaultValue} readonly />;
};

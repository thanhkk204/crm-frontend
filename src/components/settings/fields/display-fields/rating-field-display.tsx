import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { RatingDisplay } from '../display/rating-display';

export const RatingFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  return <RatingDisplay value={fieldDefinition?.defaultValue} readonly />;
};

import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { LinksDisplay } from '../display/links-display';

export const LinksFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  return <LinksDisplay value={fieldDefinition?.defaultValue} />;
};

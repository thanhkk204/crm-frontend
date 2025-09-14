import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { EmailsDisplay } from '../display/emails-display';

export const EmailsFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  return <EmailsDisplay value={fieldDefinition?.defaultValue} />;
};

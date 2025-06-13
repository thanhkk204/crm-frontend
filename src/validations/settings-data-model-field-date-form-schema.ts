import { z } from 'zod';
import { fieldDateSettings } from './field-date-settings';

export const settingsDataModelFieldDateFormSchema = z.object({
  settings: fieldDateSettings.optional(),
});

import type { FieldMetadataItemOption } from '@/types/graphql';
import { v4 } from 'uuid';
import { computeOptionValueFromLabel } from '../multiple-objects/compute-option-value-from-label.utils';
import { generateNewSelectOptionLabel } from './generate-new-select-option-label';
import { getNextThemeColor } from './get-next-theme-color';

export const generateNewSelectOption = (
  options: FieldMetadataItemOption[],
): FieldMetadataItemOption => {
  const newOptionLabel = generateNewSelectOptionLabel(options);

  return {
    color: getNextThemeColor(options[options.length - 1]?.color),
    id: v4(),
    label: newOptionLabel,
    position: options.length,
    value: computeOptionValueFromLabel(newOptionLabel),
  };
};

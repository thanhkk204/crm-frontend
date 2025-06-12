import { FieldDateDisplayFormat } from '@/types/record-fields/FieldMetadata';

export const getDisplayFormatLabel = (
  displayFormat: FieldDateDisplayFormat,
) => {
  switch (displayFormat) {
    case FieldDateDisplayFormat.CUSTOM:
      return `Custom`;
    case FieldDateDisplayFormat.RELATIVE:
      return `Relative`;
    case FieldDateDisplayFormat.USER_SETTINGS:
      return `Default`;
    default:
      return '';
  }
};

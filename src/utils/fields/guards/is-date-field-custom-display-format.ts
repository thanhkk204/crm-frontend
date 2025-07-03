import { FieldDateDisplayFormat } from '@/types/record-fields/FieldMetadata';

export const isDateFieldCustomDisplayFormat = (
  displayFormat: FieldDateDisplayFormat,
): displayFormat is FieldDateDisplayFormat =>
  displayFormat === FieldDateDisplayFormat.CUSTOM;

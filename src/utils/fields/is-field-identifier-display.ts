import type { FieldMetadataItem } from '@/types/graphql';
import { isFieldFullName } from './guards/is-field-fullname';
import { isFieldNumber } from './guards/is-field-number';
import { isFieldText } from './guards/is-field-text';

export const isFieldIdentifierDisplay = (
  field: Pick<FieldMetadataItem, 'type'>,
  isLabelIdentifier: boolean,
) =>
  isLabelIdentifier
  && (isFieldText(field) || isFieldFullName(field) || isFieldNumber(field));

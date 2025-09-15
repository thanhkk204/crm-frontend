import type { FC, ReactNode } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import type { FieldMetadataItem } from '@/types/graphql';
import { useMemo } from 'react';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { isFieldActor } from '@/utils/fields/guards/is-field-actor';
import { isFieldAddress } from '@/utils/fields/guards/is-field-address';
import { isFieldArray } from '@/utils/fields/guards/is-field-array';
import { isFieldBoolean } from '@/utils/fields/guards/is-field-boolean';
import { isFieldCurrency } from '@/utils/fields/guards/is-field-currency';
import { isFieldDate } from '@/utils/fields/guards/is-field-date';
import { isFieldDateTime } from '@/utils/fields/guards/is-field-date-time';
import { isFieldFullName } from '@/utils/fields/guards/is-field-fullname';
import { isFieldLinks } from '@/utils/fields/guards/is-field-links';
import { isFieldMultiSelect } from '@/utils/fields/guards/is-field-multi-select';
import { isFieldNumber } from '@/utils/fields/guards/is-field-number';
import { isFieldRating } from '@/utils/fields/guards/is-field-rating';
import { isFieldRawJson } from '@/utils/fields/guards/is-field-raw-json';
import { isFieldRelationFromManyObjects } from '@/utils/fields/guards/is-field-relation-from-many-objects';
import { isFieldRelationToOneObject } from '@/utils/fields/guards/is-field-relation-to-one-object';
import { isFieldRichTextV2 } from '@/utils/fields/guards/is-field-rich-text-v2';
import { isFieldRichText } from '@/utils/fields/guards/is-field-rich-text-v2-value';
import { isFieldSelect } from '@/utils/fields/guards/is-field-select';
import { isFieldText } from '@/utils/fields/guards/is-field-text';
import { isFieldUuid } from '@/utils/fields/guards/is-field-uuid';
import { isFieldIdentifierDisplay } from '@/utils/fields/is-field-identifier-display';
import { ActorFieldDisplay } from '../display-fields/actor-field-display';
import AddressFieldDisplay from '../display-fields/address-field-display';
import { ArrayFieldDisplay } from '../display-fields/array-field-display';
import { BooleanFieldDisplay } from '../display-fields/boolean-field-display';
import { CurrencyFieldDisplay } from '../display-fields/currency-field-display';
import { DateFieldDisplay } from '../display-fields/date-field-display';
import { DateTimeFieldDisplay } from '../display-fields/date-time-field-display';
import { FullNameFieldDisplay } from '../display-fields/fullname-field-display';
import { JsonFieldDisplay } from '../display-fields/json-field-display';
import { LinksFieldDisplay } from '../display-fields/links-field-display';
import { MultiSelectFieldDisplay } from '../display-fields/multi-select-field-display';
import { NumberFieldDisplay } from '../display-fields/number-field-display';
import { RatingFieldDisplay } from '../display-fields/rating-field-display';
import { RichTextFieldDisplay } from '../display-fields/rich-text-field-display';
import { RichTextV2FieldDisplay } from '../display-fields/rich-text-v2-field-display';
import { SelectFieldDisplay } from '../display-fields/select-field-display';
import TextFieldDisplay from '../display-fields/text-field-display';
import { UuidFieldDisplay } from '../display-fields/uuid-field-display';
import ChipDisplay from './chip-display';
import { RelationFromManyFieldDisplay } from './relation-from-many-field-display';
import { RelationToOneFieldDisplay } from './relation-to-one-field-display';

type FieldDisplayProps = {
  field: FieldMetadataItem;
  isLabelIdentifier: boolean;
  data?: any;
  nameSingular?: string;
  emptyValue?: ReactNode;
};

const FieldDisplay: FC<FieldDisplayProps> = ({
  field,
  isLabelIdentifier,
  data,
  nameSingular,
  emptyValue = '-',
}) => {
  const { handleFindObjItemsById } = useObjectItemsProvider();
  const type = field?.type;
  const currentValue = data?.[field?.name];

  const isChipDisplay = isFieldIdentifierDisplay(field, isLabelIdentifier);
  const currentObjectMetadata = handleFindObjItemsById(
    field?.relation?.targetObjectMetadata?.id,
  );

  const fieldDefinition: IFieldDisplay['fieldDefinition'] = useMemo(() => {
    return {
      defaultValue: currentValue,
      fieldMetadataId: field?.id,
      iconName: 'FieldIcon',
      label: field?.label ?? '',
      metadata: {
        objectMetadataNameSingular: nameSingular ?? '',
        relationObjectMetadataNameSingular:
          currentObjectMetadata?.nameSingular ?? '',
        settings: field?.settings ?? { displayFormat: 'RELATIVE' },
        options: field?.options ?? [],
        fieldName: field?.name ?? '',
      },
      type,
    };
  }, [
    type,
    currentValue,
    field?.id,
    field?.label,
    nameSingular,
    currentObjectMetadata?.nameSingular,
    field?.settings,
    field?.options,
    field?.name,
  ]);

  const objectRelation = {
    type,
    metadata: { relationType: field?.relation?.type } as any,
  };

  return (
    <>
      {currentValue
        ? (
            <>
              {isChipDisplay
                ? (
                    <ChipDisplay
                      value={currentValue}
                      placeholderColorSeed={field?.id}
                    />
                  )
                : (
                    <>
                      {isFieldBoolean({ type }) && (
                        <BooleanFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldAddress({ type }) && (
                        <AddressFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldCurrency({ type }) && (
                        <CurrencyFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldText({ type }) && (
                        <TextFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldDate({ type }) && (
                        <DateFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldDateTime({ type }) && (
                        <DateTimeFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldFullName({ type }) && (
                        <FullNameFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldRawJson({ type }) && (
                        <JsonFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldNumber({ type }) && (
                        <NumberFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldRichText({ type }) && (
                        <RichTextFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldRichTextV2({ type }) && (
                        <RichTextV2FieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldUuid({ type }) && (
                        <UuidFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldArray({ type }) && (
                        <ArrayFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldLinks({ type }) && (
                        <LinksFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldRating({ type }) && (
                        <RatingFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldSelect({ type }) && (
                        <SelectFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldMultiSelect({ type }) && (
                        <MultiSelectFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldActor({ type }) && (
                        <ActorFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldRelationToOneObject(objectRelation) && (
                        <RelationToOneFieldDisplay fieldDefinition={fieldDefinition} />
                      )}
                      {isFieldRelationFromManyObjects(objectRelation) && (
                        <RelationFromManyFieldDisplay
                          fieldDefinition={fieldDefinition}
                        />
                      )}
                    </>
                  )}
            </>
          )
        : (
            emptyValue
          )}
    </>
  );
};

export default FieldDisplay;

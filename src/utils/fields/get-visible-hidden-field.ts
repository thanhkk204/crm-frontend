import type { View } from '@/generated/graphql';
import type { FieldMetadataItem, FieldMetadataItemView } from '@/types/graphql';
import type { ViewObjectOption } from '@/types/views/view-object-option';
import { isLabelIdentifierField } from '@/helpers/object-metadata/is-label-identifier-field';

type GetVisibleHiddenFieldParams = {
  view?: View;
  filterableFieldMetadataItems?: FieldMetadataItem[];
  labelIdentifierFieldMetadataId?: string;
};

export const sortFieldPosition = (fields: FieldMetadataItemView[]) => {
  return fields?.sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
};

export const getVisibleHiddenField = ({
  filterableFieldMetadataItems,
  view,
  labelIdentifierFieldMetadataId,
}: GetVisibleHiddenFieldParams) => {
  const viewFields
    = view?.viewFields?.edges?.reduce((total, current) => {
      const currentNode = current?.node;
      if (!total?.has(currentNode?.fieldMetadataId)) {
        total.set(currentNode?.fieldMetadataId, currentNode);
      }
      return total;
    }, new Map()) || new Map();

  const { hiddenFields, visibleFields } = (
    filterableFieldMetadataItems ?? []
  )?.reduce(
    (total: ViewObjectOption, current: FieldMetadataItem) => {
      const visibleField = viewFields?.get(current?.id);
      const isLabelIdentifier = isLabelIdentifierField({
        fieldMetadataItem: { id: current?.id ?? '', name: current?.name ?? '' },
        objectMetadataItem: {
          labelIdentifierFieldMetadataId: labelIdentifierFieldMetadataId ?? '',
        },
      });
      const newCurrent: FieldMetadataItemView = {
        ...current,
        viewFieldId: visibleField?.id,
        viewId: visibleField?.viewId,
        size: visibleField?.size,
        isVisible: visibleField?.isVisible,
        position: visibleField?.position,
        isLabelIdentifier,
      };
      if (visibleField?.isVisible) {
        total.visibleFields.push(newCurrent);
      } else {
        total.hiddenFields.push(newCurrent);
      }
      return total;
    },
    { visibleFields: [], hiddenFields: [] } as ViewObjectOption,
  );

  return {
    hiddenFields: sortFieldPosition(hiddenFields),
    visibleFields: sortFieldPosition(visibleFields),
  };
};

/* eslint-disable react-refresh/only-export-components */
import type { View } from '@/generated/graphql';
import type { FieldMetadataItem, FieldMetadataItemView, ObjectMetadataItem } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import { useFilterableFieldMetadataItems } from '@/hooks/workspace/use-filterable-field-metadata-items';
import { isLabelIdentifierField } from '@/utils/string/is-label-identifier-field';
import { createContext, use, useMemo } from 'react';
import { useViews } from './views-provider';

const ObjectOptionsDropdownViewContext = createContext<ObjectOptionsDropdownViewProviderValue>({
  countVisibleFields: 0,
  hiddenFields: [],
  visibleFields: [],
});

type ObjectOptionsDropdownViewProviderProps = {
  objectMetadataItem?: ObjectMetadataItem;
} & PropsWithChildren;

type ObjectOptionsDropdownViewProviderValue = {
  view?: View;
  countVisibleFields: number;
  recordGroupFieldMetadata?: FieldMetadataItem;
} & Pick<ObjectOptionsDropdownViewProviderProps, 'objectMetadataItem'> & ViewObjectOption;

type ViewObjectOption = { visibleFields: FieldMetadataItemView[]; hiddenFields: FieldMetadataItemView[] };

const ObjectOptionsDropdownViewProvider: FC<ObjectOptionsDropdownViewProviderProps> = ({ objectMetadataItem, children }) => {
  const { handleFindViewByObjectItem } = useViews();
  const view = useMemo(() => handleFindViewByObjectItem(objectMetadataItem?.id), [handleFindViewByObjectItem, objectMetadataItem]);
  const { filterableFieldMetadataItems } = useFilterableFieldMetadataItems(objectMetadataItem?.id ?? '');
  const recordGroupFieldMetadata = useMemo(() => {
    return filterableFieldMetadataItems?.find(item => item?.id === view?.kanbanFieldMetadataId, []);
  }, [view, filterableFieldMetadataItems]);

  const viewFields = useMemo(() => {
    const viewFields = view?.viewFields?.edges?.map(edge => edge.node) || [];
    return filterableFieldMetadataItems?.reduce((total: ViewObjectOption, current: FieldMetadataItem) => {
      const visibleField = viewFields?.find(item => current?.id === item?.fieldMetadataId);
      const isLabelIdentifier = isLabelIdentifierField({
        fieldMetadataItem: { id: current?.id ?? '', name: current?.name ?? '' },
        objectMetadataItem: { labelIdentifierFieldMetadataId: objectMetadataItem?.labelIdentifierFieldMetadataId ?? '' },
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
    }, { visibleFields: [], hiddenFields: [] } as ViewObjectOption);
  }, [view, filterableFieldMetadataItems, objectMetadataItem]);

  const values = useMemo((): ObjectOptionsDropdownViewProviderValue => {
    return {
      view,
      objectMetadataItem,
      ...viewFields,
      countVisibleFields: viewFields?.visibleFields?.length ?? 0,
      recordGroupFieldMetadata,
    };
  }, [view, objectMetadataItem, viewFields, recordGroupFieldMetadata]);
  return (<ObjectOptionsDropdownViewContext value={values}>{children}</ObjectOptionsDropdownViewContext>);
};

export const useObjectOptionsDropdownViewProvider = () => use(ObjectOptionsDropdownViewContext);

export default ObjectOptionsDropdownViewProvider;

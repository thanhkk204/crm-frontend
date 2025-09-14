/* eslint-disable react-refresh/only-export-components */
import type { FC, PropsWithChildren } from 'react';
import type { View } from '@/generated/graphql';
import type {
  FieldMetadataItem,
  FieldMetadataItemView,
  ObjectMetadataItem,
} from '@/types/graphql';
import { createContext, use, useMemo } from 'react';
import { useViewFieldMetadata } from '@/hooks/views/use-view-field-metadata';

const ObjectOptionsDropdownViewContext
  = createContext<ObjectOptionsDropdownViewProviderValue>({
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
} & Pick<ObjectOptionsDropdownViewProviderProps, 'objectMetadataItem'>
& ViewObjectOption;

type ViewObjectOption = {
  visibleFields: FieldMetadataItemView[];
  hiddenFields: FieldMetadataItemView[];
};

const ObjectOptionsDropdownViewProvider: FC<
  ObjectOptionsDropdownViewProviderProps
> = ({ objectMetadataItem, children }) => {
  const { visibleFields, view, hiddenFields, filterableFieldMetadataItems }
    = useViewFieldMetadata(objectMetadataItem);
  const recordGroupFieldMetadata = useMemo(() => {
    return filterableFieldMetadataItems?.find(
      item => item?.id === view?.kanbanFieldMetadataId,
      [],
    );
  }, [view, filterableFieldMetadataItems]);

  const values = useMemo((): ObjectOptionsDropdownViewProviderValue => {
    return {
      view,
      objectMetadataItem,
      visibleFields,
      hiddenFields,
      countVisibleFields: visibleFields?.length ?? 0,
      recordGroupFieldMetadata,
    };
  }, [
    view,
    objectMetadataItem,
    visibleFields,
    hiddenFields,
    recordGroupFieldMetadata,
  ]);
  return (
    <ObjectOptionsDropdownViewContext value={values}>
      {children}
    </ObjectOptionsDropdownViewContext>
  );
};

export const useObjectOptionsDropdownViewProvider = () =>
  use(ObjectOptionsDropdownViewContext);

export default ObjectOptionsDropdownViewProvider;

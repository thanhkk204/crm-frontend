'use client';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorWrapper } from '@/components/ui/selector';
import { columnTableObjects } from '@/configs/columns/object';
import { useCombinedGetTotalCount } from '@/hooks/multiple-objects/use-combined-get-total-count';
import { useFilteredObjectMetadataItems } from '@/hooks/object-metadata/use-filtered-object-metadata-items';
import { useMemo, useState } from 'react';

const ObjectsPage = () => {
  const [searchValue, setSearchValue] = useState('');

  const { alphaSortedActiveObjectMetadataItems, inactiveObjectMetadataItems, activeObjectMetadataItems } = useFilteredObjectMetadataItems();
  const { totalCountByObjectMetadataItemNamePlural } = useCombinedGetTotalCount({
    objectMetadataItems: [
      ...activeObjectMetadataItems,
      ...inactiveObjectMetadataItems,
    ],
  });
  console.warn('totalCountByObjectMetadataItemNamePlural', totalCountByObjectMetadataItemNamePlural);

  // Filter objects based on search value
  const filteredObjectMetadataItems = useMemo(() => {
    if (!searchValue.trim()) {
      return alphaSortedActiveObjectMetadataItems;
    }

    const lowerSearchValue = searchValue.toLowerCase();
    return alphaSortedActiveObjectMetadataItems.filter(item =>
      item.labelPlural?.toLowerCase().includes(lowerSearchValue)
      || item.labelSingular?.toLowerCase().includes(lowerSearchValue)
      || item.namePlural?.toLowerCase().includes(lowerSearchValue)
      || item.nameSingular?.toLowerCase().includes(lowerSearchValue),
    );
  }, [alphaSortedActiveObjectMetadataItems, searchValue]);

  const newColumnTableObjects = useMemo(() => columnTableObjects(totalCountByObjectMetadataItemNamePlural || {}), [totalCountByObjectMetadataItemNamePlural]);
  return (
    <>
      <HeadingForm title="Data model">
        <SelectorWrapper className="h-40"></SelectorWrapper>
      </HeadingForm>

      <HeadingForm title="Existing objects" classNameContent="space-y-5">
        <InputFilter
          placeholder="Search for an object..."
          onChangeValue={setSearchValue}
        />

        <ReactTableGridCustom
          hiddenSTT
          hiddenPagination
          columns={newColumnTableObjects}
          data={filteredObjectMetadataItems}
          total={filteredObjectMetadataItems?.length}
        />
      </HeadingForm>
    </>
  );
};

export default ObjectsPage;

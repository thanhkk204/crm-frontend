'use client';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorWrapper } from '@/components/ui/selector';
import { columnTableObjects } from '@/configs/columns/object';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useCombinedGetTotalCount } from '@/hooks/multiple-objects/use-combined-get-total-count';
import { useFilteredObjectMetadataItems } from '@/hooks/object-metadata/use-filtered-object-metadata-items';
import { formatReplaceKey } from '@/utils/join-url';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

const ObjectsPage = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');

  const {
    inactiveNonSystemObjectMetadataItems,
    activeNonSystemObjectMetadataItems,
  } = useFilteredObjectMetadataItems();
  const objectMetadataItems = useMemo(
    () => [
      ...activeNonSystemObjectMetadataItems,
      ...inactiveNonSystemObjectMetadataItems,
    ],
    [activeNonSystemObjectMetadataItems, inactiveNonSystemObjectMetadataItems],
  );
  const { totalCountByObjectMetadataItemNamePlural } = useCombinedGetTotalCount(
    {
      objectMetadataItems,
    },
  );

  // Filter objects based on search value
  const filteredObjectMetadataItems = useMemo(() => {
    if (!searchValue.trim()) {
      return objectMetadataItems;
    }

    const lowerSearchValue = searchValue.toLowerCase();
    return objectMetadataItems.filter(
      item =>
        item.labelPlural?.toLowerCase().includes(lowerSearchValue)
        || item.labelSingular?.toLowerCase().includes(lowerSearchValue)
        || item.namePlural?.toLowerCase().includes(lowerSearchValue)
        || item.nameSingular?.toLowerCase().includes(lowerSearchValue),
    );
  }, [objectMetadataItems, searchValue]);

  const newColumnTableObjects = useMemo(
    () => columnTableObjects(totalCountByObjectMetadataItemNamePlural || {}),
    [totalCountByObjectMetadataItemNamePlural],
  );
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
          onCellClick={({ row: { namePlural } }) => {
            router.push(
              formatReplaceKey(dynamicPaths.settingObjects, namePlural),
            );
          }}
          hiddenSTT
          hiddenPagination
          rowClass={() => 'cursor-pointer'}
          columns={newColumnTableObjects}
          data={filteredObjectMetadataItems}
          total={filteredObjectMetadataItems?.length}
        />
      </HeadingForm>
    </>
  );
};

export default ObjectsPage;

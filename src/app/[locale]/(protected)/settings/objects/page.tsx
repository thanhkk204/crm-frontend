'use client';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorWrapper } from '@/components/ui/selector';
import { columnTableObjects } from '@/configs/columns/object';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useFilteredObjectMetadataItems } from '@/hooks/object-metadata/use-filtered-object-metadata-items';
import { formatReplaceKey } from '@/utils/join-url';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';

const ObjectsPage = () => {
  const { alphaSortedActiveObjectMetadataItems } = useFilteredObjectMetadataItems();
  const router = useRouter();

  const newColumnTableObjects = useMemo(() => columnTableObjects(), []);

  return (
    <>
      <HeadingForm title="Data model">
        <SelectorWrapper className="h-40"></SelectorWrapper>
      </HeadingForm>

      <HeadingForm title="Existing objects" classNameContent="space-y-5">
        <InputFilter placeholder="Search for an object..." />

        <ReactTableGridCustom
          onCellClick={({ row: { namePlural } }) => {
            router.push(formatReplaceKey(dynamicPaths.settingObjects, namePlural));
          }}
          hiddenSTT
          hiddenPagination
          columns={newColumnTableObjects}
          data={alphaSortedActiveObjectMetadataItems}
          total={alphaSortedActiveObjectMetadataItems?.length}
          rowClass={() => 'cursor-pointer'}
        />
      </HeadingForm>
    </>
  );
};

export default ObjectsPage;

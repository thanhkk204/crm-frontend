'use client';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { FC } from 'react';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { columnTableObjectFields } from '@/configs/columns/object';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { routerPath } from '@/configs/router-path';
import { useFieldMetadataItem } from '@/hooks/object-metadata/use-field-metadata-item';
import { formatReplaceKey } from '@/utils/join-url';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo } from 'react';

type TabObjectFieldsProps = {
  objectMetadataItem?: ObjectMetadataItem;
};

const TabObjectFields: FC<TabObjectFieldsProps> = ({ objectMetadataItem }) => {
  const router = useRouter();
  const pathname = usePathname();
  const {
    activateMetadataField,
    deactivateMetadataField,
    deleteMetadataField,
    isProgress,
  } = useFieldMetadataItem();
  const newFields = useMemo(
    () => objectMetadataItem?.fields?.filter(item => !item?.isSystem),
    [objectMetadataItem?.fields],
  );

  const newColumnTableNamePlural = useMemo(
    () =>
      columnTableObjectFields({
        activateMetadataField,
        deactivateMetadataField,
        deleteMetadataField,
        currentMetadata: objectMetadataItem,
      }),
    [
      activateMetadataField,
      deactivateMetadataField,
      deleteMetadataField,
      objectMetadataItem,
    ],
  );

  return (
    <HeadingForm
      title="Fields"
      description="Customise the fields available in the Company views."
      classNameContent="space-y-5"
    >
      <InputFilter name="search" placeholder="Search a field..." />

      <ReactTableGridCustom
        hiddenSTT
        hiddenPagination
        columns={newColumnTableNamePlural}
        data={newFields ?? []}
        total={newFields?.length}
        onCellClick={({ row: { name, relation }, column: { key } }) => {
          let url = formatReplaceKey(
            dynamicPaths.settingObjectsField,
            objectMetadataItem?.namePlural ?? '',
            name,
          );
          const namePlural = relation?.targetObjectMetadata?.namePlural;
          if (key === 'data_type' && namePlural) {
            url = formatReplaceKey(routerPath.settingsObjects);
          }
          !isProgress && router.push(url);
        }}
      />
      <Button
        className="mt-3"
        onClick={() => {
          router.push(`${pathname}${routerPath.createFieldObject}`);
        }}
      >
        + Add field
      </Button>
    </HeadingForm>
  );
};

export default TabObjectFields;

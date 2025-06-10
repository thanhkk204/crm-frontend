import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { ObjectMetadataItem } from '@/types/graphql';
import StatusObject from '@/components/settings/objects/status-object';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon } from '@/components/ui/selector';

export const columnTableObjects = (totalCountByObjectMetadataItemNamePlural?: Record<string, number | undefined>): TColumnsTable<ObjectMetadataItem> => {
  return [
    {
      key: 'name',
      name: 'Name',
      renderCell: ({ row: { icon, labelPlural } }) => {
        return <SelectorWithIcon className="text-deep-smoke-gray" icon={<IconMapping icon={icon as any} size={18} />} title={labelPlural} />;
      },
    },

    {
      key: 'type',
      name: 'Type',
      renderCell: ({ row: { isActive, isCustom } }) => {
        return <StatusObject isActive={isActive} isCustom={isCustom} />;
      },
    },
    {
      key: 'fields',
      name: 'Fields',
      renderCell: ({ row: { fields } }) => {
        return fields?.reduce((total, current) => !current?.isSystem ? total += 1 : total, 0);
      },
    },

    {
      key: 'instances',
      name: 'Instances',
      renderCell: ({ row: { namePlural } }) => {
        return totalCountByObjectMetadataItemNamePlural?.[namePlural] ?? 0;
      },
    },
  ];
};

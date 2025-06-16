import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnTableObjectFields } from '@/types/columns';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import StatusObject from '@/components/settings/objects/status-object';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import BadgeStatus from '@/components/ui/badge-status';
import HoverItem from '@/components/ui/hover-item';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon, SelectorWrapperIcon } from '@/components/ui/selector';
import { SETTINGS_FIELD_TYPE_CONFIGS } from '@/constants/settings-field-type-configs';
import { cn } from '@/utils/cn';
import { IconArchive, IconArchiveOff, IconDotsVertical, IconEye } from '@tabler/icons-react';

export const columnTableObjects = (totalCountByObjectMetadataItemNamePlural?: Record<string, number | undefined>): TColumnsTable<ObjectMetadataItem> => {
  return [
    {
      key: 'name',
      name: 'Name',
      renderCell: ({ row: { icon, labelPlural } }) => {
        console.warn('🚀 ~ columnTableObjects ~ icon:', icon, labelPlural);
        return <SelectorWithIcon className="text-333333" icon={<IconMapping icon={icon as any} size={18} />} title={labelPlural} />;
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

    {
      name: 'Status',
      key: 'status',
      renderCell: ({ row: { isActive } }) => {
        return <BadgeStatus className="w-fit" color={isActive ? 'green' : 'red'}>{isActive ? 'Active' : 'Inactive'}</BadgeStatus>;
      },
    },
  ];
};

export const columnTableObjectFields = ({ activateMetadataField, deactivateMetadataField, currentMetadata }: IColumnTableObjectFields): TColumnsTable<FieldMetadataItem> => {
  return [
    {
      name: 'Name',
      key: 'name',
      renderCell: ({ row: { icon, label } }) => {
        return <SelectorWithIcon className="text-333333" icon={<IconMapping icon={icon as any} size={16} />} title={label} />;
      },
    },

    {
      name: 'Field type',
      key: 'field_type',
      renderCell: ({ row: { isActive, isCustom } }) => {
        return <StatusObject isActive={isActive ?? false} isCustom={isCustom ?? false} />;
      },
    },

    {
      name: 'Status',
      key: 'status',
      renderCell: ({ row: { isActive } }) => {
        return <BadgeStatus className="w-fit" color={isActive ? 'green' : 'red'}>{isActive ? 'Active' : 'Inactive'}</BadgeStatus>;
      },
    },

    {
      name: 'Data type',
      key: 'data_type',
      renderCell: ({ row: { type, relationDefinition } }) => {
        const targetObjectMetadata = relationDefinition?.targetObjectMetadata;
        const current = SETTINGS_FIELD_TYPE_CONFIGS?.[type as keyof typeof SETTINGS_FIELD_TYPE_CONFIGS];
        const Icon = current?.Icon;

        return (
          <div className="flex items-center gap-3">
            {Icon
              && (
                <SelectorWrapperIcon className="text-666666 size-5">
                  <Icon size={16} color="#5e90f2" fill="#d1dffb" />
                </SelectorWrapperIcon>
              )}
            <span className={cn('text-sm', targetObjectMetadata?.namePlural && 'capitalize underline cursor-pointer')}>{targetObjectMetadata?.namePlural || current?.label}</span>
          </div>
        );
      },
    },

    {
      key: 'actions',
      name: '',
      width: 50,
      maxWidth: 50,
      minWidth: 50,
      renderCell: ({ row: { isActive, id } }) => {
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div>
                <HoverItem className="w-fit rounded p-1">
                  <IconDotsVertical size={18} />
                </HoverItem>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <IconEye size={16} />
                View
              </DropdownMenuItem>

              <DropdownMenuItem onClick={async () => {
                if (isActive) {
                  await deactivateMetadataField?.(id, currentMetadata?.id ?? '');
                } else {
                  await activateMetadataField?.(id, currentMetadata?.id ?? '');
                }
              }}
              >
                {isActive
                  ? (
                      <>
                        <IconArchive size={16} />
                        Deactivate
                      </>
                    )
                  : (
                      <>
                        <IconArchiveOff size={16} />
                        Activate
                      </>
                    )}

              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
};

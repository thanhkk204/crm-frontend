import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnTableObjectFields } from '@/types/columns/object';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import StatusObject from '@/components/settings/objects/status-object';
import { Button } from '@/components/shadcn-ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import BadgeStatus from '@/components/ui/badge-status';
import IconMapping from '@/components/ui/icon-mapping';
import {
  SelectorWithIcon,
  SelectorWrapperIcon,
} from '@/components/ui/selector';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { SETTINGS_FIELD_TYPE_CONFIGS } from '@/constants/settings-field-type-configs';
import { cn } from '@/utils/cn';
import { formatReplaceKey } from '@/utils/join-url';
import {
  IconDotsVertical,
  IconEye,
  IconPower,
  IconTrash,
} from '@tabler/icons-react';

export const columnTableObjects = (
  totalCountByObjectMetadataItemNamePlural?: Record<string, number | undefined>,
): TColumnsTable<ObjectMetadataItem> => {
  return [
    {
      key: 'name',
      name: 'Name',
      renderCell: ({ row: { icon, labelPlural } }) => {
        return (
          <SelectorWithIcon
            className="text-333333"
            icon={<IconMapping icon={icon as any} size={18} />}
            title={labelPlural}
          />
        );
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
        return fields?.reduce(
          (total, current) => (!current?.isSystem ? (total += 1) : total),
          0,
        );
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
        return (
          <BadgeStatus className="w-fit" color={isActive ? 'green' : 'red'}>
            {isActive ? 'Active' : 'Inactive'}
          </BadgeStatus>
        );
      },
    },
  ];
};

export const columnTableObjectFields = ({
  activateMetadataField,
  deactivateMetadataField,
  deleteMetadataField,
  currentMetadata,
}: IColumnTableObjectFields): TColumnsTable<FieldMetadataItem> => [
  {
    name: 'Name',
    key: 'name',
    renderCell: ({ row: { icon, label } }) => {
      return (
        <SelectorWithIcon
          className="text-333333"
          icon={<IconMapping icon={icon as any} size={16} />}
          title={label}
        />
      );
    },
  },
  {
    name: 'Field type',
    key: 'type',
    renderCell: ({ row }) => row.type,
  },
  {
    name: 'Status',
    key: 'isActive',
    renderCell: ({ row: { isActive } }) => {
      return (
        <BadgeStatus className="w-fit" color={isActive ? 'green' : 'red'}>
          {isActive ? 'Active' : 'Inactive'}
        </BadgeStatus>
      );
    },
  },
  {
    name: 'Data type',
    key: 'data_type',
    renderCell: ({ row: { type, relation } }) => {
      const targetObjectMetadata = relation?.targetObjectMetadata;
      const current
        = SETTINGS_FIELD_TYPE_CONFIGS?.[
          type as keyof typeof SETTINGS_FIELD_TYPE_CONFIGS
        ];
      const Icon = current?.Icon;

      return (
        <div className="flex items-center gap-3">
          {Icon && (
            <SelectorWrapperIcon className="text-666666 size-5">
              <Icon size={16} color="#5e90f2" fill="#d1dffb" />
            </SelectorWrapperIcon>
          )}
          <span
            className={cn(
              'text-sm',
              targetObjectMetadata?.namePlural
              && 'capitalize underline cursor-pointer',
            )}
          >
            {targetObjectMetadata?.namePlural || current?.label}
          </span>
        </div>
      );
    },
  },
  {
    name: 'Actions',
    key: 'actions',
    renderCell: ({ row }) => (
      <div
        role="button"
        tabIndex={0}
        onClick={e => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
          }
        }}
        aria-label="Actions"
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <IconDotsVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation();
                const url = formatReplaceKey(
                  dynamicPaths.settingObjectsField,
                  currentMetadata?.namePlural ?? '',
                  row.name,
                );
                window.location.href = url;
              }}
            >
              <IconEye className="mr-2 h-4 w-4" />
              View
            </DropdownMenuItem>
            {row.isActive
              ? (
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      deactivateMetadataField?.(row.id, currentMetadata?.id ?? '');
                    }}
                    className="text-red-600 data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15"
                  >
                    <IconPower className="mr-2 h-4 w-4" />
                    Deactivate
                  </DropdownMenuItem>
                )
              : (
                  <>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        activateMetadataField?.(row.id, currentMetadata?.id ?? '');
                      }}
                      className="text-green-600 data-[highlighted]:text-green-600 data-[highlighted]:bg-green-500/15"
                    >
                      <IconPower className="mr-2 h-4 w-4" />
                      Activate
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMetadataField?.(row);
                      }}
                      className="text-red-600 data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15"
                    >
                      <IconTrash className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </>
                )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
];

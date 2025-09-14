import { IconEye } from '@tabler/icons-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/shadcn-ui/dropdown-menu';
import {
  FilterBackButtonHeader,
  FilterDropdownMenuItem,
} from '@/components/ui/filter-dropdown';
import HoverItem from '@/components/ui/hover-item';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon } from '@/components/ui/selector';
import { dynamicPaths } from '@/configs/dynamic-paths';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { useCreateViewField } from '@/services/client/metadata/use-create-view-field';
import { useUpdateViewField } from '@/services/client/metadata/use-update-view-field';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { formatReplaceKey } from '@/utils/join-url';

const ObjectOptionsDropdownHiddenFieldsContent = () => {
  const router = useRouter();
  const { hiddenFields, view, objectMetadataItem }
    = useObjectOptionsDropdownViewProvider();
  const href = formatReplaceKey(
    dynamicPaths.settingObjects,
    objectMetadataItem?.namePlural ?? '',
  );
  const { handleCreateRecord } = useCreateViewField();
  const { handleUpdateRecord } = useUpdateViewField();
  const { handleContentChange } = useObjectOptionsDropdownViewContentProvider();
  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader
          label="Hidden Fields"
          onClick={() => handleContentChange(CONTENT_TYPE_OPTIONS.FIELDS)}
        />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1">
        {hiddenFields.map((field) => {
          return (
            <DropdownMenuItem
              key={field?.id}
              className="flex items-center justify-between gap-1 group cursor-pointer"
            >
              <div className="flex items-center gap-1">
                <SelectorWithIcon
                  icon={<IconMapping icon={field?.icon as any} size={16} />}
                  title={field?.label}
                />
              </div>
              <HoverItem
                className="rounded p-1  cursor-pointer"
                onClick={(e) => {
                  if (field?.viewFieldId) {
                    handleUpdateRecord(field?.viewFieldId, {
                      position: field?.position,
                      isVisible: true,
                      size: field?.size,
                    });
                  } else {
                    handleCreateRecord(
                      {
                        fieldMetadataId: field?.id,
                        isVisible: true,
                        viewId: view?.id,
                      },
                      () => {
                        router.refresh();
                      },
                    );
                  }
                  e.preventDefault();
                }}
              >
                <IconEye
                  size={16}
                  className="opacity-0 invisible text-666666 group-hover:opacity-100 group-hover:visible transition-opacity duration-200"
                />
              </HoverItem>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem className="m-1" asChild>
        <Link href={href}>
          <FilterDropdownMenuItem icon="IconSettings" label="Edit Fields" />
        </Link>
      </DropdownMenuItem>
    </div>
  );
};

export default ObjectOptionsDropdownHiddenFieldsContent;

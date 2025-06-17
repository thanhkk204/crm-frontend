import type { FieldMetadataItemOption } from '@/types/graphql';
import type { FC } from 'react';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import HoverItem from '@/components/ui/hover-item';
import { IconCheck, IconDotsVertical, IconGripVertical, IconTrash } from '@tabler/icons-react';
import SettingsSelectColor from './settings-select-color';

type SettingsDataModelFieldSelectFormItemProps = {
  option: FieldMetadataItemOption;
  defaultValue?: any;
};

const SettingsDataModelFieldSelectFormItem: FC<SettingsDataModelFieldSelectFormItemProps> = ({ option }) => {
  return (
    <div className="flex items-center gap-4">
      <IconGripVertical size={16} className="text-cccccc" />
      <SettingsSelectColor color={option?.color} />
      <InputDebouncedField placeholder="Option" value={option?.label} className="h-6" classWapper="flex-1" />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div>
            <HoverItem className="rounded p-1 text-cccccc">
              <IconDotsVertical size={16} />
            </HoverItem>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem>
            <IconCheck size={16} />
            Set as default
          </DropdownMenuItem>

          <DropdownMenuItem className="data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15 text-red-600">
            <IconTrash size={16} />
            Remove option
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

    </div>
  );
};

export default SettingsDataModelFieldSelectFormItem;

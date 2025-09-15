'use client';
import type { FC } from 'react';
import type { FieldMetadataItemOption } from '@/types/graphql';
import type { useInputDebouncedPayload } from '@/types/hooks';
import {
  IconCheck,
  IconDotsVertical,
  IconGripVertical,
  IconTrash,
  IconX,
} from '@tabler/icons-react';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import HoverItem from '@/components/ui/hover-item';
import { cn } from '@/utils/cn';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import SettingsSelectColor from './settings-select-color';

type SettingsDataModelFieldSelectFormItemProps = {
  option: FieldMetadataItemOption;
  defaultValue?: any;
  handleRemove?: (option: FieldMetadataItemOption) => void;
  handleSetDefault?: (option: FieldMetadataItemOption) => void;
} & Pick<useInputDebouncedPayload, 'onValueChange' | 'timer'>;

const SettingsDataModelFieldSelectFormItem: FC<
  SettingsDataModelFieldSelectFormItemProps
> = ({
  option,
  handleRemove,
  defaultValue,
  handleSetDefault,
  onValueChange,
  timer,
}) => {
  const valueOption = applySimpleQuotesToString(option?.value);
  const isCheck
    = typeof defaultValue === 'string'
      ? defaultValue === valueOption
      : defaultValue?.includes(valueOption);
  return (
    <div className="flex items-center gap-4">
      <IconGripVertical size={16} className="text-cccccc" />
      <SettingsSelectColor color={option?.color} />
      <InputDebouncedField
        placeholder="Option"
        value={option?.label}
        className={cn('h-6', isCheck && 'pr-6')}
        classWapper="flex-1"
        onValueChange={onValueChange}
        timer={timer}
        endContent={(
          <>
            {isCheck && (
              <IconCheck
                size={16}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-cccccc"
              />
            )}
          </>
        )}
      />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div>
            <HoverItem className="rounded p-1 text-cccccc">
              <IconDotsVertical size={16} />
            </HoverItem>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={() => handleSetDefault?.(option)}
          >
            {isCheck ? <IconX size={16} /> : <IconCheck size={16} />}
            {isCheck ? 'Remove as default' : 'Set as default'}
          </DropdownMenuItem>

          {!isCheck && (
            <DropdownMenuItem
              onClick={() => handleRemove?.(option)}
              className="data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15 text-red-600 cursor-pointer"
            >
              <IconTrash size={16} />
              Remove option
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SettingsDataModelFieldSelectFormItem;

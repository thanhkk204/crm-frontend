import { IconCheck } from '@tabler/icons-react';
import { useState } from 'react';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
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
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { useObjectOptionsDropdownViewProvider } from '@/contexts/object-options-dropdown-view-provider';
import { useSearchRecordGroupField } from '@/hooks/fields/use-search-record-group-field';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import { ViewType } from '@/types/views';
import { isDefined } from '@/utils/isDefined';

const ObjectOptionsDropdownRecordGroupFieldsContent = () => {
  const { objectMetadataItem, view, recordGroupFieldMetadata }
    = useObjectOptionsDropdownViewProvider();
  const [inputText, setInputText] = useState('');
  const { filteredRecordGroupFieldMetadataItems } = useSearchRecordGroupField({
    input: inputText,
    fields: objectMetadataItem?.fields,
  });
  const { handleContentChange } = useObjectOptionsDropdownViewContentProvider();
  // const { deleteViewGroupRecords } = usePersistViewGroupRecords();

  return (
    <div>
      <DropdownMenuLabel className="p-1">
        <FilterBackButtonHeader
          label="Group by"
          onBack={() => handleContentChange(CONTENT_TYPE_OPTIONS.RECORD_GROUPS)}
        />
      </DropdownMenuLabel>
      <DropdownMenuSeparator className="my-0" />
      <InputFilter
        data-tabindex
        tabIndex={0}
        placeholder="Search fields"
        className="rounded-none border-0 text-333333 shadow-none py-0 px-3 h-7 placeholder-shown:text-sm"
        startContent={<></>}
        onChangeValue={value => setInputText(value)}
      />
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuGroup className="p-1 space-y-1">
        {view?.type === ViewType.Table && (
          <HoverItem
            active={!isDefined(recordGroupFieldMetadata)}
            className="rounded p-1 flex justify-between items-center cursor-pointer text-666666"
          >
            <span className="text-sm">None</span>
            {!isDefined(recordGroupFieldMetadata) && <IconCheck size={16} />}
          </HoverItem>
        )}

        {filteredRecordGroupFieldMetadataItems?.map((fieldMetadataItem) => {
          const isActive
            = fieldMetadataItem?.id === recordGroupFieldMetadata?.id;
          return (
            <HoverItem
              key={fieldMetadataItem?.id}
              active={!isDefined(recordGroupFieldMetadata)}
              className="rounded p-1 flex justify-between items-center cursor-pointer text-666666"
            >
              <SelectorWithIcon
                icon={(
                  <IconMapping
                    icon={fieldMetadataItem?.icon as any}
                    size={16}
                  />
                )}
                title={fieldMetadataItem?.label}
              />
              {isActive && <IconCheck size={16} />}
            </HoverItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator className="my-0" />
      <DropdownMenuItem className="m-1">
        <FilterDropdownMenuItem
          icon="IconSettings"
          label="Create select field"
        />
      </DropdownMenuItem>
    </div>
  );
};

export default ObjectOptionsDropdownRecordGroupFieldsContent;

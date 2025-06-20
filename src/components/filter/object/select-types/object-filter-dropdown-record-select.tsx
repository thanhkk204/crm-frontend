import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';
import HoverItem from '@/components/ui/hover-item';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';
import { getRelationObjectMetadataNameSingular } from '@/helpers/object-metadata/get-relation-object-metadata-name-singular';
import { useRecordsForSelect } from '@/hooks/multiple-objects/use-records-for-select';

const ObjectFilterDropdownRecordSelect = () => {
  const { applyOneRecordFilter } = useApplyOneRecordFilterProvider();
  const field = applyOneRecordFilter?.field;

  const objectNameSingular = getRelationObjectMetadataNameSingular({
    field,
  });

  const { recordsToSelect } = useRecordsForSelect({
    searchFilterText: applyOneRecordFilter?.displayValue ?? '',
    selectedIds: [],
    objectNameSingular: objectNameSingular ?? '',
    limit: 10,
  });

  return (
    <div>
      <InputDebouncedField
        placeholder={applyOneRecordFilter?.field?.label ?? ''}
        className="border-0 shadow-none h-8 p-0 px-1"
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        value={applyOneRecordFilter?.displayValue ?? ''}
      />
      <div className="border-t flex flex-col gap-1 pt-1">
        {recordsToSelect?.map((item) => {
          return (
            <HoverItem
              key={item?.id}
              className="rounded p-1 cursor-pointer flex items-center gap-2"
            >
              <CheckboxField name="ss" className="w-4 h-4 [&>svg]:w-3 [&>svg]:h-3" />
              <div className="flex items-center gap-2">
                {item?.name && <AvatarPlaceholder name={item?.name} />}
                <span className="text-sm">{item?.name}</span>
              </div>
            </HoverItem>
          );
        })}

      </div>
    </div>
  );
};

export default ObjectFilterDropdownRecordSelect;

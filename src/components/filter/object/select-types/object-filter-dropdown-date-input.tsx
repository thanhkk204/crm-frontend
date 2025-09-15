import { formatDate, getYear } from 'date-fns';
import DropdownCalendar from '@/components/custom-fields/date-picker-field/dropdown-calendar';
import { Calendar } from '@/components/shadcn-ui/calendar';
import { useApplyOneRecordFilterProvider } from '@/contexts/apply-one-record-filter-provider';

const ObjectFilterDropdownDateInput = () => {
  const { applyOneRecordFilter, handleSetApplyRecordFilter }
    = useApplyOneRecordFilterProvider();
  return (
    <div>
      <Calendar
        mode="single"
        captionLayout="dropdown"
        toYear={getYear(new Date())}
        fromYear={1970}
        components={{
          Dropdown: DropdownCalendar,
        }}
        classNames={{
          caption_label: 'hidden',
          caption_dropdowns:
            'flex items-center justify-center gap-2 w-full [&>*]:w-full [&>div:first-child]:hidden',
        }}
        selected={
          applyOneRecordFilter?.value
            ? new Date(applyOneRecordFilter?.value)
            : undefined
        }
        onSelect={(date) => {
          handleSetApplyRecordFilter({
            displayValue: date
              ? formatDate(date, 'MM/dd/yyyy H:mm:ss a')
              : undefined,
            value: date?.toISOString(),
          });
        }}
      />
    </div>
  );
};

export default ObjectFilterDropdownDateInput;

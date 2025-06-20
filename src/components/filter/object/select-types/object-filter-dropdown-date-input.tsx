import DropdownCalendar from '@/components/custom-fields/date-picker-field/dropdown-calendar';
import { Calendar } from '@/components/shadcn-ui/calendar';
import { getYear } from 'date-fns';

const ObjectFilterDropdownDateInput = () => {
  return (
    <div>
      <Calendar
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
      />
    </div>
  );
};

export default ObjectFilterDropdownDateInput;

'use client';
import type { CalendarProps } from '@/components/shadcn-ui/calendar';
import type { FieldWapperOmit } from '@/types/fields';
import type { FC, ReactNode } from 'react';

import { Button } from '@/components/shadcn-ui/button';
import { Calendar } from '@/components/shadcn-ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import { cn } from '@/utils/cn';
import { format } from 'date-fns';
import { useMemo, useState } from 'react';
import { PiCalendarDots } from 'react-icons/pi';
import WapperField from '../wapper-field';

export type DatePickerFieldProps = {
  selected?: Date;
  selectedForm?: Date;
  selectedTo?: Date;
  mode?: CalendarProps['mode'];
  numberOfMonths?: number;
  placeholder?: string;
  onSelect?: (...arg: any) => void;
  formatStr?: string;
  calendarProps?: Pick<
    CalendarProps,
    'toYear' | 'fromYear' | 'captionLayout' | 'components' | 'classNames'
  >;
  defaultMonth?: Date;
  contentFooter?: ReactNode;
  classContent?: string;
  buttonClassName?: string;
} & FieldWapperOmit;

export const DatePickerField: FC<DatePickerFieldProps> = ({
  selected,
  label,
  labelProps,
  required,
  msgError,
  mode = 'single',
  numberOfMonths = 1,
  placeholder,
  selectedForm,
  selectedTo,
  onSelect,
  formatStr = 'dd.MM.yyyy',
  calendarProps,
  defaultMonth,
  contentFooter,
  classContent,
  classWapper,
  buttonClassName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isPlaceholder = !(selected || selectedForm || selectedTo);

  const valueDate = useMemo(() => {
    if (mode === 'single') {
      return {
        mode,
        selected,
        onSelect,
      };
    } else if (mode === 'range') {
      return {
        mode,
        selected: {
          to: selectedTo,
          from: selectedForm,
        },
        onSelect,
      };
    }
    return {};
  }, [mode, selected, selectedTo, selectedForm, onSelect]);

  const valueButton = useMemo((): any => {
    if (isPlaceholder) {
      return <span>{placeholder}</span>;
    }
    if (mode === 'single' && selected) {
      return format(selected, formatStr);
    } else if (mode === 'range' && selectedForm) {
      return `${format(selectedForm, formatStr)}${selectedTo ? ` - ${format(selectedTo, formatStr)}` : ''}`?.trim();
    }
  }, [
    selected,
    formatStr,
    placeholder,
    isPlaceholder,
    mode,
    selectedForm,
    selectedTo,
  ]);

  return (
    <WapperField
      label={label}
      labelProps={labelProps}
      required={required}
      msgError={msgError}
      classWapper={classWapper}
    >
      <div className={cn('grid gap-2 w-full')}>
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button
              id="date"
              type="button"
              variant="outline"
              className={cn(
                'w-full justify-start text-left font-normal shadow-sm',
                isPlaceholder && 'text-muted-foreground',
                buttonClassName,
              )}
            >
              <PiCalendarDots />
              {valueButton}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className={cn('w-auto p-0', classContent)}
            align="start"
          >
            <Calendar
              initialFocus
              {...valueDate}
              {...calendarProps}
              numberOfMonths={numberOfMonths}
              onDayClick={() => mode === 'single' && setIsOpen(false)}
              defaultMonth={defaultMonth}
            />
            {contentFooter}
          </PopoverContent>
        </Popover>
      </div>
    </WapperField>
  );
};

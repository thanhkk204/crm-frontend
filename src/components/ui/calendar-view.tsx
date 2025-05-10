/* eslint-disable react/no-unstable-default-props */
import type { CalendarOptions } from '@fullcalendar/core';
import { cn } from '@/utils/cn';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import '@/styles/_full-calendar.css';

type EventColors = Record<
  string,
  {
    bg: string;
    text: string;
  }
>;

type CalendarViewProps = {
  wrapperClass?: string;
  eventColors?: (colors: EventColors) => EventColors;
} & CalendarOptions;

const defaultColorList: Record<
  string,
  {
    bg: string;
    text: string;
  }
> = {
  red: {
    bg: 'bg-[#fbddd9]',
    text: 'text-gray-900',
  },
  orange: {
    bg: 'bg-[#ffc6ab]',
    text: 'text-gray-900',
  },
  yellow: {
    bg: 'bg-[#ffd993]',
    text: 'text-gray-900',
  },
  green: {
    bg: 'bg-[#bee9d3]',
    text: 'text-gray-900',
  },
  blue: {
    bg: 'bg-[#bce9fb]',
    text: 'text-gray-900',
  },
  purple: {
    bg: 'bg-[#ccbbfc]',
    text: 'text-gray-900',
  },
};

const CalendarView = (props: CalendarViewProps) => {
  const {
    wrapperClass,
    eventColors = () => defaultColorList,
    ...rest
  } = props;

  return (
    <div className={cn('calendar', wrapperClass)}>
      <FullCalendar
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'title',
          center: '',
          right: 'dayGridMonth,timeGridWeek,timeGridDay prev,next',
        }}
        eventContent={(arg: any) => {
          const { extendedProps } = arg.event;
          const { isEnd, isStart } = arg;
          return (
            <div
              className={cn(
                'custom-calendar-event',
                extendedProps.eventColor
                  ? (eventColors(defaultColorList)
                    || defaultColorList)[
                      extendedProps.eventColor
                    ]?.bg
                  : '',
                extendedProps.eventColor
                  ? (eventColors(defaultColorList)
                    || defaultColorList)[
                      extendedProps.eventColor
                    ]?.text
                  : '',
                isEnd
                && !isStart
                && 'rounded-tl-none! rounded-bl-none! !rtl:rounded-tr-none !rtl:rounded-br-none',
                !isEnd
                && isStart
                && 'rounded-tr-none! rounded-br-none! !rtl:rounded-tl-none !rtl:rounded-bl-none',
              )}
            >
              {!(isEnd && !isStart) && (
                <span>{arg.timeText}</span>
              )}
              <span className="font-bold ml-1 rtl:mr-1">
                {arg.event.title}
              </span>
            </div>
          );
        }}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        locale="vi"
        height="400px"
        {...rest}
      />
    </div>
  );
};

export default CalendarView;

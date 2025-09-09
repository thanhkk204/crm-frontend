'use client';
import Calendar from '@/components/calendar/calendar';
import { CalendarProvider } from '@/components/calendar/calendar-context';
import { useCalendarEventsQuery } from '@/generated/graphql';
import { endOfMonth, startOfMonth } from 'date-fns';
import { useState } from 'react';

const CalendarTimeline = () => {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const { data: dataCalendarEvent, refetch } = useCalendarEventsQuery({
    variables: {
      filter: {
        ...(currentDate && {
          startsAt: {
            gte: startOfMonth(currentDate),
          },
          endsAt: {
            lte: endOfMonth(currentDate),
          },
        }),
      },
      first: 10000,
    },
  });
  return (
    <CalendarProvider>
      <Calendar
        events={dataCalendarEvent?.calendarEvents?.edges ?? []}
        currentDate={currentDate}
        reload={refetch}
        setCurrentDate={setCurrentDate}
      />
    </CalendarProvider>
  );
};

export default CalendarTimeline;

'use client';
import type { Event } from 'react-big-calendar';
import { addDays, format, getDay, parse, startOfWeek } from 'date-fns';
import * as viLocale from 'date-fns/locale/vi'; // ✅ import đúng chuẩn
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = {
  vi: viLocale,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const events: Event[] = [
  {
    title: 'Hẹn khách A',
    start: new Date(),
    end: addDays(new Date(), 1),
  },
  {
    title: 'Hẹn khách B',
    start: new Date(2025, 4, 11, 10, 30),
    end: new Date(2025, 4, 11, 11, 30),
  },
];

export default function MyCalendar() {
  return (
    <div style={{ height: 400 }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        defaultView="week"
        views={['week', 'day']}
      />
    </div>
  );
}

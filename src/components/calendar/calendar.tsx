'use client';

import type { CalendarEvent, CalendarEventEdge } from '@/generated/graphql';
import type { EventInput } from '@fullcalendar/core';
import type { Dispatch, SetStateAction } from 'react';
import { useCreateCalendarEventMutation } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { IconTable } from '@tabler/icons-react';
import { useEffect, useMemo, useRef } from 'react';
import TitleWithDescription from '../design/title-with-description';
import CalendarHeaderFullCalendar from './calendar-header';
import EventModalFullCalendar from './event-modal';
import '../../styles/_full-calendar.css';

type CalendarProps = {
  events?: CalendarEventEdge[];
  currentDate: Date;
  reload?: () => void;
  setCurrentDate?: Dispatch<SetStateAction<Date>>;
};

export default function Calendar({ events, currentDate, reload, setCurrentDate }: CalendarProps) {
  const calendarRef = useRef<FullCalendar>(null);
  const { handleForm, isOpen, onClose, values } = useInitModal<CalendarEvent | undefined>(undefined);
  const [createCalendarEvent] = useCreateCalendarEventMutation();

  const newEvents = useMemo(() => (events ?? [])?.map(({ node: event }): EventInput => {
    return {
      id: event?.id,
      title: event?.title ?? '',
      start: event?.startsAt ?? '',
      end: event?.endsAt ?? '',
      classNames: ['event-item'],
    };
  }, []), [events]);

  const handleDateSelect = (selectInfo: any) => {
    handleForm({
      id: '',
      title: '',
      startsAt: selectInfo?.start,
      endsAt: selectInfo?.end,
    });
  };

  const handleEventClick = (clickInfo: any) => {
    const event = (events ?? [])?.find(e => e?.node?.id === clickInfo.event.id);
    if (event) {
      handleForm(event?.node as CalendarEvent);
    }
  };

  const handleEventDrop = (dropInfo: any) => {
    const currentEvent = dropInfo.event;
    const id = currentEvent?.id;
    const startsAt = currentEvent.start;
    const endsAt = currentEvent.end;
    if (!currentEvent) {
      return;
    }
    createCalendarEvent({
      variables: {
        data: {
          id,
          startsAt,
          endsAt,
        },
        upsert: true,
      },
    });
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate?.(today);
    calendarRef.current?.getApi().gotoDate(today);
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const calendarApi = calendarRef.current?.getApi();
    if (direction === 'prev') {
      calendarApi?.prev();
    } else {
      calendarApi?.next();
    }

    const currentStart = calendarApi?.view?.currentStart;
    if (currentStart) {
      setCurrentDate?.(currentStart);
    }
  };

  useEffect(() => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.gotoDate(currentDate);
    }
  }, [currentDate]);

  return (
    <div className="flex flex-col gap-4 h-dvh">
      <CalendarHeaderFullCalendar
        onTodayClickAction={goToToday}
        onNavigateAction={navigateDate}
        currentDate={currentDate}
        onClickOpenAction={() => handleForm(undefined)}
      />

      <div className="bg-white p-4 rounded-lg space-y-2 border">
        <TitleWithDescription
          title="Chọn chế độ xem"
          classNameTitle="text-base"
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex items-center space-x-2 px-3 py-2 text-sm border rounded-md transition-colors border-gray-300 hover:bg-blue-50 hover:border-blue-300"
              style={{
                borderLeftColor: 'rgb(30, 64, 175)',
                borderLeftWidth: 3,
              }}
            >
              <IconTable size={20} />
              <span>Họp khách hàng (60p)</span>
            </button>

            <button
              type="button"
              className="flex items-center space-x-2 px-3 py-2 text-sm border rounded-md transition-colors border-gray-300 hover:bg-blue-50 hover:border-blue-300"
              style={{
                borderLeftColor: 'rgb(30, 64, 175)',
                borderLeftWidth: 3,
              }}
            >
              <IconTable size={20} />
              <span>Họp nội bộ (30p)</span>
            </button>

            <button
              type="button"
              className="flex items-center space-x-2 px-3 py-2 text-sm border rounded-md transition-colors border-gray-300 hover:bg-blue-50 hover:border-blue-300"
              style={{
                borderLeftColor: 'rgb(30, 64, 175)',
                borderLeftWidth: 3,
              }}
            >
              <IconTable size={20} />
              <span>Nghỉ giải lao (15p)</span>
            </button>
          </div>
        </TitleWithDescription>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="w-full h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <FullCalendar
            ref={calendarRef}
            plugins={[
              dayGridPlugin,
              timeGridPlugin,
              interactionPlugin,
              listPlugin,
            ]}
            initialView="dayGridMonth"
            headerToolbar={false}
            height="100%"
            events={newEvents}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={true}
            select={handleDateSelect}
            eventClick={handleEventClick}
            editable={true}
            droppable={true}
            eventDrop={handleEventDrop}
            locale="vi"
            firstDay={1}
            dayHeaderFormat={{ weekday: 'long' }}
            dayCellClassNames="hover:bg-gray-50 transition-colors duration-200"
            eventClassNames="cursor-pointer hover:opacity-80 transition-opacity duration-200"
          />
        </div>
      </div>

      <EventModalFullCalendar
        open={isOpen}
        onClose={onClose}
        reload={reload}
        event={values}
      />
    </div>
  );
}

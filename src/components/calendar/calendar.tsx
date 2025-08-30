'use client';

import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { IconTable } from '@tabler/icons-react';
import { useEffect, useRef } from 'react';
import TitleWithDescription from '../design/title-with-description';
import { useCalendar } from './calendar-context';
import CalendarHeaderFullCalendar from './calendar-header';
import EventModalFullCalendar from './event-modal';
import '../../styles/_full-calendar.css';

const eventTypeColors = {
  meeting: '#FEF3C7', // Yellow
  internal: '#DBEAFE', // Blue
  break: '#D1FAE5', // Green
  important: '#FEE2E2', // Red
  holiday: '#F3E8FF', // Purple
};

const eventTypeBorders = {
  meeting: '#F59E0B',
  internal: '#3B82F6',
  break: '#10B981',
  important: '#EF4444',
  holiday: '#8B5CF6',
};

export default function Calendar() {
  const { state, dispatch } = useCalendar();
  const calendarRef = useRef<FullCalendar>(null);

  const filteredEvents = state.events.filter(
    event => state.quickFilters[event.type],
  );

  const handleDateSelect = (selectInfo: any) => {
    dispatch({ type: 'SET_MODAL_OPEN', payload: true });
    dispatch({
      type: 'SET_SELECTED_EVENT',
      payload: {
        id: '',
        title: '',
        start: selectInfo.start,
        end: selectInfo.end,
        type: 'meeting',
      },
    });
  };

  const handleEventClick = (clickInfo: any) => {
    const event = state.events.find(e => e.id === clickInfo.event.id);
    if (event) {
      dispatch({ type: 'SET_SELECTED_EVENT', payload: event });
      dispatch({ type: 'SET_MODAL_OPEN', payload: true });
    }
  };

  const handleEventDrop = (dropInfo: any) => {
    const event = state.events.find(e => e.id === dropInfo.event.id);
    if (event) {
      dispatch({
        type: 'UPDATE_EVENT',
        payload: {
          ...event,
          start: dropInfo.event.start,
          end: dropInfo.event.end,
        },
      });
    }
  };

  const goToToday = () => {
    const today = new Date();
    dispatch({ type: 'SET_CURRENT_DATE', payload: today });
    calendarRef.current?.getApi().gotoDate(today);
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const calendarApi = calendarRef.current?.getApi();
    if (direction === 'prev') {
      calendarApi?.prev();
    } else {
      calendarApi?.next();
    }
  };

  useEffect(() => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.gotoDate(state.currentDate);
    }
  }, [state.currentDate]);

  return (
    <div className="flex flex-col gap-4 h-dvh">
      <CalendarHeaderFullCalendar
        onTodayClickAction={goToToday}
        onNavigateAction={navigateDate}
        currentDate={state.currentDate}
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
            events={filteredEvents.map(event => ({
              id: event.id,
              title: event.title,
              start: event.start,
              end: event.end,
              backgroundColor: eventTypeColors[event.type],
              borderColor: eventTypeBorders[event.type],
              textColor: '#374151',
              classNames: ['event-item'],
            }))}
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

      <EventModalFullCalendar />
    </div>
  );
}

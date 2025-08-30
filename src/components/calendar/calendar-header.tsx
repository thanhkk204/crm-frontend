'use client';

import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Plus, Settings } from 'lucide-react';
import { Button } from '../shadcn-ui/button';
import { useCalendar } from './calendar-context';

type CalendarHeaderProps = {
  onTodayClickAction: () => void;
  onNavigateAction: (direction: 'prev' | 'next') => void;
  currentDate: Date;
};

export default function CalendarHeader({
  onTodayClickAction,
  onNavigateAction,
  currentDate,
}: CalendarHeaderProps) {
  const { dispatch } = useCalendar();

  const handleCreateEvent = () => {
    const now = new Date();
    const endTime = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour later

    dispatch({
      type: 'SET_SELECTED_EVENT',
      payload: {
        id: '',
        title: '',
        start: now,
        end: endTime,
        type: 'meeting',
      },
    });
    dispatch({ type: 'SET_MODAL_OPEN', payload: true });
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h3 className="text-base font-bold text-gray-900">
          Lịch Công việc -
          {' '}
          {format(currentDate, 'MMMM yyyy', { locale: vi })}
        </h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onTodayClickAction}
            className="hover:bg-gray-50 transition-colors duration-200"
          >
            Hôm nay
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigateAction('prev')}
            className="hover:bg-gray-50 transition-colors duration-200"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigateAction('next')}
            className="hover:bg-gray-50 transition-colors duration-200"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <Button
          variant="outline"
          size="sm"
          className="hover:bg-gray-50 transition-colors duration-200"
        >
          <Settings className="h-4 w-4 mr-2" />
          Tất cả sự kiện
        </Button>
        <Button
          onClick={handleCreateEvent}
          className="bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200"
          size="sm"
        >
          <Plus className="h-4 w-4 mr-2" />
          Tạo lịch
        </Button>
      </div>
    </div>
  );
}

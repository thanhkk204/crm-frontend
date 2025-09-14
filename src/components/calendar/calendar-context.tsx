'use client';

import type { ReactNode } from 'react';
import { createContext, use, useMemo, useReducer } from 'react';

export type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'internal' | 'break' | 'important' | 'holiday';
  description?: string;
  duration?: number;
  isHoliday?: boolean;
};

type CalendarState = {
  events: CalendarEvent[];
  currentDate: Date;
  view: 'month' | 'week' | 'day';
  selectedEvent: CalendarEvent | null;
  isModalOpen: boolean;
  showLunarCalendar: boolean;
  quickFilters: {
    meeting: boolean;
    internal: boolean;
    break: boolean;
    important: boolean;
    holiday: boolean;
  };
};

type CalendarAction
  = | { type: 'ADD_EVENT'; payload: CalendarEvent }
    | { type: 'UPDATE_EVENT'; payload: CalendarEvent }
    | { type: 'DELETE_EVENT'; payload: string }
    | { type: 'SET_CURRENT_DATE'; payload: Date }
    | { type: 'SET_VIEW'; payload: 'month' | 'week' | 'day' }
    | { type: 'SET_SELECTED_EVENT'; payload: CalendarEvent | null }
    | { type: 'SET_MODAL_OPEN'; payload: boolean }
    | { type: 'TOGGLE_LUNAR_CALENDAR' }
    | { type: 'TOGGLE_FILTER'; payload: keyof CalendarState['quickFilters'] };

// Vietnamese holidays for 2025
const vietnameseHolidays = [
  {
    id: 'tet-2025',
    title: 'Tết Nguyên Đán',
    start: new Date(2025, 0, 29),
    end: new Date(2025, 1, 2),
    type: 'holiday' as const,
    isHoliday: true,
  },
  {
    id: 'hung-kings-2025',
    title: 'Giỗ Tổ Hùng Vương',
    start: new Date(2025, 3, 18),
    end: new Date(2025, 3, 18),
    type: 'holiday' as const,
    isHoliday: true,
  },
  {
    id: 'liberation-day-2025',
    title: 'Ngày Giải phóng miền Nam',
    start: new Date(2025, 3, 30),
    end: new Date(2025, 3, 30),
    type: 'holiday' as const,
    isHoliday: true,
  },
  {
    id: 'labor-day-2025',
    title: 'Ngày Quốc tế Lao động',
    start: new Date(2025, 4, 1),
    end: new Date(2025, 4, 1),
    type: 'holiday' as const,
    isHoliday: true,
  },
  {
    id: 'independence-day-2025',
    title: 'Ngày Quốc khánh',
    start: new Date(2025, 8, 2),
    end: new Date(2025, 8, 2),
    type: 'holiday' as const,
    isHoliday: true,
  },
];

const initialState: CalendarState = {
  events: [
    ...vietnameseHolidays,
    {
      id: '1',
      title: 'Follow up lead Lê Thị Mai',
      start: new Date(2025, 6, 2, 9, 0),
      end: new Date(2025, 6, 2, 10, 0),
      type: 'meeting',
      duration: 60,
    },
    {
      id: '2',
      title: 'Demo sản phẩm cho DEF Technology',
      start: new Date(2025, 6, 3, 14, 0),
      end: new Date(2025, 6, 3, 15, 0),
      type: 'meeting',
      duration: 60,
    },
    {
      id: '3',
      title: 'Báo giá cho Doanh nghiệp PQR',
      start: new Date(2025, 6, 4, 10, 0),
      end: new Date(2025, 6, 4, 11, 0),
      type: 'meeting',
      duration: 60,
    },
    {
      id: '4',
      title: 'Nghỉ giải lao',
      start: new Date(2025, 6, 9, 9, 0),
      end: new Date(2025, 6, 9, 9, 15),
      type: 'break',
      duration: 15,
    },
    {
      id: '5',
      title: 'Technical support cho order ORD-003',
      start: new Date(2025, 6, 8, 14, 0),
      end: new Date(2025, 6, 8, 15, 0),
      type: 'important',
      duration: 60,
    },
    {
      id: '6',
      title: 'Gọi lead Công ty ABC',
      start: new Date(2025, 6, 15, 9, 0),
      end: new Date(2025, 6, 15, 10, 0),
      type: 'important',
      duration: 60,
    },
  ],
  currentDate: new Date(2025, 6, 1),
  view: 'month',
  selectedEvent: null,
  isModalOpen: false,
  showLunarCalendar: false,
  quickFilters: {
    meeting: true,
    internal: true,
    break: true,
    important: true,
    holiday: true,
  },
};

function calendarReducer(
  state: CalendarState,
  action: CalendarAction,
): CalendarState {
  switch (action.type) {
    case 'ADD_EVENT':
      return {
        ...state,
        events: [...state.events, action.payload],
      };
    case 'UPDATE_EVENT':
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.payload.id ? action.payload : event,
        ),
      };
    case 'DELETE_EVENT':
      return {
        ...state,
        events: state.events.filter(event => event.id !== action.payload),
      };
    case 'SET_CURRENT_DATE':
      return {
        ...state,
        currentDate: action.payload,
      };
    case 'SET_VIEW':
      return {
        ...state,
        view: action.payload,
      };
    case 'SET_SELECTED_EVENT':
      return {
        ...state,
        selectedEvent: action.payload,
      };
    case 'SET_MODAL_OPEN':
      return {
        ...state,
        isModalOpen: action.payload,
      };
    case 'TOGGLE_LUNAR_CALENDAR':
      return {
        ...state,
        showLunarCalendar: !state.showLunarCalendar,
      };
    case 'TOGGLE_FILTER':
      return {
        ...state,
        quickFilters: {
          ...state.quickFilters,
          [action.payload]: !state.quickFilters[action.payload],
        },
      };
    default:
      return state;
  }
}

const CalendarContext = createContext<{
  state: CalendarState;
  dispatch: React.Dispatch<CalendarAction>;
} | null>(null);

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(calendarReducer, initialState);
  const values = useMemo(() => ({ state, dispatch }), [state, dispatch]);

  return <CalendarContext value={values}>{children}</CalendarContext>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCalendar() {
  const context = use(CalendarContext);
  if (!context) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
}

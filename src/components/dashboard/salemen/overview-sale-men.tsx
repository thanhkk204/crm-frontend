/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/no-array-index-key */
'use client';
import type { ISetPage } from '@/types/dashboard';
import type { FC } from 'react';
import { Button } from '@/components/shadcn-ui/button';
import CalendarView from '@/components/ui/calendar-view';
import { Paper, PaperHeading, PaperIconWapper } from '@/components/ui/paper';
import { addDays } from 'date-fns';
import {
  CalendarDays,
  House,
  NotebookPen,
  NotebookText,
  Users,
} from 'lucide-react';
import BoxDashboardLead from '../box-dashboard-lead';
import LineChartOverview from '../line-chart-overview';

const arrLead = [
  'Số lead',
  'Số lead chuyển đổi dùng thử',
  'Số lead cần cs trong ngày',
  'Tỷ lệ chốt sale',
  'Số lead chuyển đôi mua hàng',
  'Số lead đã cs trong ngày',
];

const OverviewSalemen: FC<ISetPage> = ({ handleSetPage }) => {
  const events = [
    {
      id: 1,
      start: new Date(),
      end: addDays(new Date(), 1),
      title: 'Khách hàng A',
      eventColor: 'bg-[#fbddd9]',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Paper className="space-y-4 max-lg:col-span-1 max-xl:col-span-2">
        <PaperHeading
          Icon={House}
          title="Doanh số"
          endContentTitle={(
            <span
              className="text-sm font-normal text-gray-500 hover:underline cursor-pointer"
              onClick={() => handleSetPage?.('salemenPersonal')}
            >
              ( Xem chi tiết )
            </span>
          )}
        >
          <Button size="sm" className="h-6">
            Ngày hôm này
          </Button>
        </PaperHeading>

        <LineChartOverview />
      </Paper>

      <Paper className="space-y-3 max-lg:col-span-1 max-xl:col-span-2">
        <PaperHeading
          Icon={CalendarDays}
          title="Lịch làm việc hôm nay (4 công việc)"
        >
          <Button size="sm" onClick={() => handleSetPage?.('salemenEmployee')}>
            Xem chi tiết
          </Button>
        </PaperHeading>

        <CalendarView events={events as any} wrapperClass="h-[400px]" />
      </Paper>

      <Paper className="flex-1">
        <PaperHeading Icon={NotebookPen} title="Khách hàng cần chăm sóc">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <PaperIconWapper className="text-[#DF8637] size-6">
                <Users size={13} />
              </PaperIconWapper>
              <span className="text-gray-400">Số lượng</span>
            </div>

            <span className="font-medium">50</span>
          </div>
        </PaperHeading>

        <div className="mt-5 space-y-4">
          {Array.from({ length: 5 })
            .fill('')
            .map((_, index) => {
              return (
                <div className="flex justify-between gap-5" key={index}>
                  <div className="flex items-center gap-6">
                    <span className="font-medium inline-block truncate max-w-[300px]">
                      Nguyễn Văn A
                    </span>
                    <span className="font-medium inline-block truncate max-w-[150px]">
                      0985 665 842
                    </span>
                  </div>
                  <span className="font-medium text-green-500 cursor-pointer">
                    Quan tâm
                  </span>
                </div>
              );
            })}
        </div>
      </Paper>
      <Paper>
        <PaperHeading title="Lead cần làm việc" Icon={NotebookText}>
          <Button size="sm" onClick={() => handleSetPage?.('salemenCare')}>
            Xem chi tiết
          </Button>
        </PaperHeading>
        <div className="mt-5 grid grid-cols-2 gap-5">
          {arrLead?.map((item, index) => {
            return (
              <BoxDashboardLead title={item} key={index} value={index + 1} />
            );
          })}
        </div>
      </Paper>
    </div>
  );
};

export default OverviewSalemen;

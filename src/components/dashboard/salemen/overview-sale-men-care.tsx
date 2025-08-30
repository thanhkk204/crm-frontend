/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/no-array-index-key */
import type { ISetPage } from '@/types/dashboard';
import type { FC } from 'react';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Paper, PaperHeading, PaperItem } from '@/components/ui/paper';
import {
  columnTableDashboardLead,
  columnTableDashboardNotPaying,
} from '@/configs/columns/dashboard';
import { TiWarningOutline } from 'react-icons/ti';
import BoxDashboardLead from '../box-dashboard-lead';
import BoxDashboardProgressCare from '../box-dashboard-progress-care';

const arrLead = [
  'Thời gian chốt sales',
  'KH đánh giá',
  'Tỷ lệ phản hồi',
  'Tỷ lệ hài lòng',
  'Số lead tồn',
];

const OverviewSalemenCare: FC<ISetPage> = ({ handleSetPage }) => {
  return (
    <Paper className="space-y-9">
      <div className="flex justify-end items-center">
        <div
          role="button"
          className="text-primary text-sm font-medium cursor-pointer hover:underline"
          onClick={() => handleSetPage?.('')}
        >
          Dashboard
          {'<<<<'}
        </div>
      </div>
      <div className="grid grid-cols-1 530:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 min-[1450px]:grid-cols-5 gap-3">
        {arrLead?.map((item, index) => {
          const value = Math.floor(Math.random() * 100) + 2;
          return (
            <BoxDashboardLead
              classNameWapperIcon="size-14"
              title={item}
              key={index}
              value={value}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="w-full">
          <PaperHeading
            title="*Cảnh báo khách hàng chưa chăm"
            className="[&>h2]:text-red-500"
            hiddenBorder
          >
            <PaperItem className="px-6 py-3 text-sm font-medium flex items-center gap-1 shadow-dashboard2">
              <TiWarningOutline size={20} className="text-red-500" />
              7 khách
              hàng chưa được chăm sóc
              {' '}
              <span className="text-red-500">7 ngày</span>
            </PaperItem>
          </PaperHeading>
          <ReactTableGridCustom
            columns={columnTableDashboardNotPaying()}
            data={[] as any}
            hiddenPagination
          />
        </div>
        <div className="flex flex-col [&>:last-child]:mt-auto w-full">
          <PaperHeading
            title="*Cảnh báo hiệu suất lead ( Tỷ lệ chốt dưới 10%)"
            className="[&>h2]:text-red-500 justify-end"
            hiddenBorder
          />
          <ReactTableGridCustom
            columns={columnTableDashboardLead({ hiddenSatisfaction: true })}
            data={[] as any}
            hiddenPagination
          />
        </div>
      </div>

      <div>
        <PaperHeading title="Tiến độ chăm" hiddenBorder />
        <div className="grid md:grid-cols-2 gap-5">
          {Array.from({ length: 2 })
            .fill('')
            ?.map((_, index) => {
              return (
                <BoxDashboardProgressCare
                  title="Tổng số khách hàng được chăm trong tuần"
                  key={index}
                />
              );
            })}
        </div>
      </div>
    </Paper>
  );
};

export default OverviewSalemenCare;

/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/no-array-index-key */
import type { ISetPage } from '@/types/dashboard';
import type { FC } from 'react';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Paper, PaperHeading } from '@/components/ui/paper';
import {
  columnTableDashboardProductSales,
  columnTableDashboardTopSaler,
} from '@/configs/columns/dashboard';
import { dataFakeDashboardProgress } from '@/configs/fake-data';
import { numberMoneyVND } from '@/utils/functions';
import BoxDashboardNumber from '../box-dashboard-number';
import BoxDashboardProgressCare from '../box-dashboard-progress-care';

const OverviewSalemenPersonal: FC<ISetPage> = ({ handleSetPage }) => {
  return (
    <Paper className="space-y-6 w-full">
      <div className="space-y-3">
        <PaperHeading
          title="Thống kê cá nhân"
          className="items-start"
          hiddenBorder
        >
          <div
            role="button"
            className="text-primary text-sm font-medium cursor-pointer hover:underline"
            onClick={() => handleSetPage?.('')}
          >
            Dashboard
            {'<<<<'}
          </div>
        </PaperHeading>
        <div className="grid max-md:grid-cols-1 max-md:[&>:last-child]:col-span-1 max-xl:[&>:last-child]:col-span-2 max-xl:grid-cols-2 xl:grid-cols-3 gap-3">
          {dataFakeDashboardProgress?.map((item, index) => {
            return (
              <BoxDashboardNumber
                key={index}
                {...(item as any)}
                incrementDecrementConfig={{
                  ...item?.incrementDecrementConfig,
                  content: numberMoneyVND(
                    item?.incrementDecrementConfig?.content,
                  ),
                }}
              />
            );
          })}
        </div>
      </div>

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="w-full">
          <PaperHeading title="Doanh số theo khách hàng" hiddenBorder />
          <ReactTableGridCustom
            columns={columnTableDashboardProductSales()}
            data={[] as any}
          />
        </div>

        <div className="w-full">
          <PaperHeading title="Doanh số theo khách hàng" hiddenBorder />
          <ReactTableGridCustom
            columns={columnTableDashboardTopSaler()}
            data={[] as any}
          />
        </div>
      </div>
    </Paper>
  );
};

export default OverviewSalemenPersonal;

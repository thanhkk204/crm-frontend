/* eslint-disable react/no-array-index-key */
import { Paper, PaperHeading } from '@/components/ui/paper';
import { dataFakeDashboardProgress } from '@/configs/fake-data';
import { numberMoneyVND } from '@/utils/functions';
import { UsersRound } from 'lucide-react';
import BoxDashboardApprovedOrNot from '../box-dashboard-approved-or-not';
import BoxDashboardProgress from '../box-dashboard-progress';

const OverviewCEOSales = () => {
  return (
    <Paper className="space-y-9">
      <div className="sapce-y-5">
        <PaperHeading
          title="Mục tiêu doanh số"
          className="items-start"
          hiddenBorder
        />

        <div className="grid max-md:grid-cols-1 max-md:[&>:last-child]:col-span-1 max-xl:[&>:last-child]:col-span-2 max-xl:grid-cols-2 xl:grid-cols-3 gap-3">
          {dataFakeDashboardProgress?.map((item, index) => {
            return (
              <BoxDashboardProgress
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

      <div className="sapce-y-5">
        <PaperHeading title="Doanh số chi nhánh" hiddenBorder />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {Array.from({ length: 4 })
            .fill('')
            ?.map((_, index) => {
              return (
                <BoxDashboardApprovedOrNot
                  Icon={<UsersRound size={20} />}
                  branchTitle={`Chi nhánh ${index + 1}`}
                  key={index}
                  approved={100000000}
                />
              );
            })}
        </div>
      </div>

      <div className="sapce-y-5">
        <PaperHeading title="Doanh số phòng ban" hiddenBorder />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {Array.from({ length: 4 })
            .fill('')
            ?.map((_, index) => {
              return (
                <BoxDashboardApprovedOrNot
                  Icon={<UsersRound size={20} />}
                  branchTitle={`Phòng ban ${index + 1}`}
                  key={index}
                  approved={100000000}
                />
              );
            })}
        </div>
      </div>
    </Paper>
  );
};

export default OverviewCEOSales;

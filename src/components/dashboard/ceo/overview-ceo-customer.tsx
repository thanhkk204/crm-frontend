/* eslint-disable react/no-array-index-key */
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Paper, PaperHeading } from '@/components/ui/paper';
import { columnTableDashboardProductSales } from '@/configs/columns/dashboard';
import BoxDashboardReportCustomer from '../box-dashboard-report-customer';

const OverviewCEOCustomer = () => {
  return (
    <Paper className="space-y-4">
      <div>
        <PaperHeading title="Thống kê khách hàng" hiddenBorder />
        <div className="grid min-[1380px]:grid-cols-3 md:grid-cols-2 gap-10">
          {Array.from({ length: 5 })
            .fill('')
            ?.map((_, index) => {
              return <BoxDashboardReportCustomer key={index} />;
            })}
        </div>
      </div>

      <div>
        <PaperHeading title="Doanh số theo khách hàng" hiddenBorder />
        <ReactTableGridCustom
          columns={columnTableDashboardProductSales()}
          data={[] as any}
        />
      </div>
    </Paper>
  );
};

export default OverviewCEOCustomer;

/* eslint-disable react/no-array-index-key */
import { Paper, PaperHeading, PaperItem } from '../ui/paper';
import BoxDashboardLead from './box-dashboard-lead';
import BoxDashboardNumber from './box-dashboard-number';
import BoxDashboardProgressCare from './box-dashboard-progress-care';

const arrLead = [
  'Số lead',
  'Tỷ lệ chốt sale',
  'Thời gian chốt sales',
  'KH đánh giá',
  'Số lead chuyển đổi dùng thử',
  'Số lead chuyển đôi mua hàng',
  'Tỷ lệ phản hồi',
  'Tỷ lệ hài lòng',
];

const DashboardSaleMen = () => {
  return (
    <div className="space-y-5">
      <Paper className="space-y-5">
        <PaperHeading title="Thống kê cá nhân" className="items-start" />
        <div className="grid max-md:grid-cols-1 max-md:[&>:last-child]:col-span-1 max-xl:[&>:last-child]:col-span-2 max-xl:grid-cols-2 xl:grid-cols-3 gap-3">
          {Array.from({ length: 3 })
            .fill('')
            ?.map((_, index) => {
              return (
                <BoxDashboardNumber
                  key={index}
                  title="Doanh số ngày hiện tại/ KPI ngày"
                  money={10000000}
                  titleSub="So với ngày Hôm qua"
                />
              );
            })}
        </div>

        <div className="grid 530:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 !mt-11">
          {arrLead?.map((item, index) => {
            const value = Math.floor(Math.random() * 100) + 2;
            return <BoxDashboardLead title={item} key={index} value={value} />;
          })}
        </div>
      </Paper>

      <Paper className="space-y-9">
        <div className="space-y-5">
          <PaperHeading
            title="Thống kê lead chăm sóc"
            className="items-start"
          />

          <PaperItem className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 shadow-dashboard2 rounded-3xl p-4">
            {arrLead?.slice(0, 3)?.map((item, index) => {
              const value = Math.floor(Math.random() * 100) + 2;
              return (
                <BoxDashboardLead title={item} key={index} value={value} />
              );
            })}
          </PaperItem>
        </div>

        <div className="space-y-5">
          <PaperHeading title="Tiến độ chăm" className="items-start" />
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
    </div>
  );
};

export default DashboardSaleMen;

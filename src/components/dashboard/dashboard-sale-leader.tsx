/* eslint-disable react/no-array-index-key */
import { Button } from '../shadcn-ui/button';
import { Paper, PaperHeading, PaperItem } from '../ui/paper';
import BoxDashboardChannel from './box-dashboard-channel';
import BoxDashboardLead from './box-dashboard-lead';
import BoxDashboardProgress from './box-dashboard-progress';
import BoxDashboardProgressCare from './box-dashboard-progress-care';
import { PieChartDashboardSale } from './pie-chart-dashboard-sale';

const arrLead = [
  'Số lead',
  'Tỷ lệ chốt sale',
  'Thời gian chốt sales',
  'KH đánh giá',
  'Số lead chuyển đổi dùng thử',
  'Số lead chuyển đôi mua hàng',
  'Tỷ lệ phản hồi',
  'Tỷ lệ hài lòng',
  'Giá trị đơn hàng trung bình',
  'Khách hàng đã ký HĐ sắp đến hạn',
];

const DashboardSaleLeader = () => {
  return (
    <div className="space-y-5">
      <Paper className="space-y-9">
        <PaperHeading title="Mục tiêu doanh số" className="items-start">
          <div className="flex flex-col gap-1 items-end">
            <Button>Xem KPI chi tiết toàn đội nhóm</Button>
            <span className="text-gray-400 text-sm">(Còn 9 ngày)</span>
          </div>
        </PaperHeading>

        <div className="grid md:grid-cols-2 max-md:[&>:first-child]:pb-2 max-md:[&>:first-child]:border-b-[1px] md:[&>:first-child]:border-r-[1px]">
          <div>
            <PieChartDashboardSale />
          </div>
          <div>
            <PieChartDashboardSale />
          </div>
        </div>

        <div className="border-b-[1px] flex justify-between max-md:px-6 max-530:px-0 max-530:gap-2 md:px-24">
          <div className="max-md:text-sm max-md:h-[40px] h-[50px] flex items-center justify-center bg-primary px-9 text-white font-medium rounded-tl-2xl rounded-tr-2xl cursor-pointer">
            Doanh số cá nhân
          </div>
          <div className="max-md:text-sm max-md:h-[40px] h-[50px] flex items-center justify-center text-primary px-9 bg-[#F4F4F4] font-medium rounded-tl-2xl rounded-tr-2xl cursor-pointer hover:bg-primary hover:text-white transition-all duration-300">
            Doanh số đội nhóm
          </div>
        </div>

        <div className="space-y-5">
          <div className="grid max-md:grid-cols-1 max-md:[&>:last-child]:col-span-1 max-xl:[&>:last-child]:col-span-2 max-xl:grid-cols-2 xl:grid-cols-3 gap-3">
            {Array.from({ length: 3 })
              .fill('')
              ?.map((_, index) => {
                return (
                  <BoxDashboardProgress
                    key={index}
                    title="Doanh số ngày hiện tại/ KPI ngày"
                    valueProgress={40}
                    money={10000000}
                    titleSub="So với ngày Hôm qua"
                  />
                );
              })}
          </div>

          <div className="grid 530:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 !mt-11">
            {arrLead?.map((item, index) => {
              const value = Math.floor(Math.random() * 100) + 2;
              return (
                <BoxDashboardLead title={item} key={index} value={value} />
              );
            })}
          </div>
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

      <Paper className="space-y-9">
        <PaperHeading title="Hiệu quả kênh Marketing" />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 border-l-[2px] border-t-[2px] border-[1px] rounded-md [&>*]:border-r-[1px] [&>*]:border-b-[1px] [&>*]:border-collapse">
          {Array.from({ length: 9 })
            .fill('')
            ?.map((_, index) => {
              return <BoxDashboardChannel key={index} />;
            })}
        </div>
      </Paper>
    </div>
  );
};

export default DashboardSaleLeader;

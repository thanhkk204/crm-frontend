/* eslint-disable react/no-array-index-key */
import BoxDashboardApprovedOrNot from '@/components/dashboard/box-dashboard-approved-or-not';
import BoxDashboardChannel from '@/components/dashboard/box-dashboard-channel';
import BoxDashboardLead from '@/components/dashboard/box-dashboard-lead';
import BoxDashboardProgress from '@/components/dashboard/box-dashboard-progress';
import BoxDashboardProgressCare from '@/components/dashboard/box-dashboard-progress-care';
import BoxDashboardReportCustomer from '@/components/dashboard/box-dashboard-report-customer';
import ChartLineBranch from '@/components/dashboard/chart-line-branch';
import { Button } from '@/components/shadcn-ui/button';
import { Paper, PaperHeading, PaperItem } from '@/components/ui/paper';
import { imagePath } from '@/configs/image-path';
import { numberMoneyVND } from '@/utils/functions';
import Image from 'next/image';

const arrLead = ['Số lead', 'Tỷ lệ chốt sale', 'Thời gian chốt sales', 'KH đánh giá', 'Số lead chuyển đổi dùng thử', 'Số lead chuyển đôi mua hàng', 'Tỷ lệ phản hồi', 'Tỷ lệ hài lòng', 'Giá trị đơn hàng trung bình', 'Khách hàng đã ký HĐ sắp đến hạn'];

export default async function Dashboard() {
  return (
    <div className="space-y-5">
      <Paper className="space-y-9">
        <PaperHeading title="Mục tiêu doanh số" className="items-start">
          <div className="flex flex-col gap-1 items-end">
            <Button>Xem KPI chi tiết toàn công ty</Button>
            <span className="text-semi-transparent text-gray-400 text-sm">(Còn 9 ngày)</span>
          </div>
        </PaperHeading>

        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 3 }).fill('')?.map((_, index) => {
            return <BoxDashboardProgress key={index} title="Doanh số toàn hệ thống hôm nay (18/04/2025)" valueProgress={40} money={10000000} titleSub="So với ngày Hôm qua" />;
          })}
        </div>

        <PaperHeading title="Doanh số chi nhánh" />
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).fill('')?.map((_, index) => {
            return <BoxDashboardApprovedOrNot key={index} />;
          })}
        </div>
        <PaperHeading title="Doanh số phòng ban" />
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).fill('')?.map((_, index) => {
            return <BoxDashboardApprovedOrNot key={index} />;
          })}
        </div>
      </Paper>

      <Paper className="space-y-9">
        <PaperHeading title="Thống kê lead công ty" />

        <div className="grid grid-cols-4 gap-5">
          {arrLead?.map((item, index) => {
            const value = Math.floor(Math.random() * 100) + 2;
            return <BoxDashboardLead title={item} key={index} value={value} />;
          })}
        </div>
      </Paper>

      <Paper className="space-y-9">
        <PaperHeading title="Tiến độ chăm" />

        <div className="grid grid-cols-2 gap-5">
          {Array.from({ length: 2 }).fill('')?.map((_, index) => {
            return <BoxDashboardProgressCare title="Tổng số khách hàng được chăm trong tuần" key={index} />;
          })}
        </div>
      </Paper>

      <Paper className="space-y-9">
        <PaperHeading title="Thống kê khách hàng" />

        <div className="grid grid-cols-3 gap-10">
          {Array.from({ length: 5 }).fill('')?.map((_, index) => {
            return <BoxDashboardReportCustomer title="Tổng số khách hàng được chăm trong tuần" key={index} />;
          })}
        </div>
      </Paper>

      <Paper className="flex gap-4">
        <PaperItem className="flex-1 space-y-4 flex flex-col">
          <PaperHeading className="[&>h2]:text-base" title="Biểu đồ DOANH THU THEO CHI NHÁNH (PHÒNG BAN)" />

          <ChartLineBranch />
        </PaperItem>

        <PaperItem className="w-96">
          <PaperHeading className="[&>h2]:text-base" title="TOP DANH THU THEO ĐỘI NHÓM" />

          <div className="mt-5 flex flex-col gap-2 items-center bg-white">
            <Image className="mix-blend-multiply bg-white" src={imagePath.top1} alt="top1" width={200} height={150} />
            <h3
              className="text-2xl font-bold uppercase mt-3 bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(90deg, #FFDA9C 0%, #8C5020 100%)',
              }}
            >
              Đội nhóm A
            </h3>
            <span className="text-green-500 font-medium text-base">
              DOANH SỐ:
              {' '}
              {numberMoneyVND(100000000)}
              {' '}
              đ
            </span>
            <span className="text-sm font-medium">(Chi nhánh 1 - Phòng ban 1)</span>
          </div>
        </PaperItem>
      </Paper>

      <Paper className="space-y-9">
        <PaperHeading title="Hiệu quả kênh Marketing" />

        <div className="grid grid-cols-3 border-l-[2px] border-t-[2px] border-[1px] rounded-md [&>*]:border-r-[1px] [&>*]:border-b-[1px] [&>*]:border-collapse">
          {Array.from({ length: 9 }).fill('')?.map((_, index) => {
            return <BoxDashboardChannel title="Tổng số khách hàng được chăm trong tuần" key={index} />;
          })}
        </div>
      </Paper>
    </div>
  );
}

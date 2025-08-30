/* eslint-disable react/no-array-index-key */
import {
  columnTableDashboardDeliverEmployee,
  columnTableDashboardLead,
  columnTableDashboardNotPaying,
  columnTableDashboardPrivateJob,
  columnTableDashboardProduct,
  columnTableDashboardProductSales,
  columnTableDashboardRankSaler,
} from '@/configs/columns/dashboard';
import { dataFakeProduct } from '@/configs/fake-data';
import { imagePath } from '@/configs/image-path';
import { numberMoneyVND } from '@/utils/functions';
import { UsersRound } from 'lucide-react';
import Image from 'next/image';
import ReactTableGridCustom from '../react-table-grid-custom';
import { Button } from '../shadcn-ui/button';
import { Paper, PaperHeading, PaperItem } from '../ui/paper';
import BoxDashboardApprovedOrNot from './box-dashboard-approved-or-not';
import BoxDashboardChannel from './box-dashboard-channel';
import BoxDashboardLead from './box-dashboard-lead';
import BoxDashboardProgress from './box-dashboard-progress';
import BoxDashboardProgressCare from './box-dashboard-progress-care';
import BoxDashboardReportCustomer from './box-dashboard-report-customer';
import ChartLineBranch from './chart-line-branch';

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

const DashboardCEO = () => {
  return (
    <div className="space-y-5 w-full">
      <Paper className="space-y-9">
        <PaperHeading title="Mục tiêu doanh số" className="items-start">
          <div className="flex flex-col gap-1 items-end">
            <Button>Xem KPI chi tiết toàn công ty</Button>
            <span className="text-gray-600 text-sm">(Còn 9 ngày)</span>
          </div>
        </PaperHeading>

        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 3 })
            .fill('')
            ?.map((_, index) => {
              return (
                <BoxDashboardProgress
                  key={index}
                  title="Doanh số toàn hệ thống hôm nay (18/04/2025)"
                  valueProgress={40}
                  money={10000000}
                  titleSub="So với ngày Hôm qua"
                />
              );
            })}
        </div>

        <PaperHeading title="Doanh số chi nhánh" />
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
        <PaperHeading title="Doanh số phòng ban" />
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
      </Paper>

      <Paper className="space-y-9 w-full">
        <PaperHeading title="Doanh số theo sản phẩm" />
        <ReactTableGridCustom
          columns={columnTableDashboardProduct()}
          data={dataFakeProduct}
          total={dataFakeProduct?.length}
        />
      </Paper>

      <Paper className="space-y-9 w-full">
        <PaperHeading title="Thống kê lead công ty" />

        <div className="grid 530:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {arrLead?.map((item, index) => {
            const value = Math.floor(Math.random() * 100) + 2;
            return <BoxDashboardLead title={item} key={index} value={value} />;
          })}
        </div>
      </Paper>

      <Paper className="space-y-9">
        <PaperHeading
          title="*Cảnh báo khách hàng chưa chăm"
          className="[&>h2]:text-red-500"
        />
        <ReactTableGridCustom
          columns={columnTableDashboardNotPaying()}
          data={[] as any}
        />

        <PaperHeading title="Tiến độ chăm" />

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

        <PaperHeading
          title="*Cảnh báo hiệu suất lead ( Tỷ lệ chốt dưới 10%)"
          className="[&>h2]:text-red-500"
        />
        <ReactTableGridCustom
          columns={columnTableDashboardLead({ hiddenSatisfaction: true })}
          data={[] as any}
        />
      </Paper>

      <Paper className="space-y-9">
        <PaperHeading title="Thống kê khách hàng" />

        <div className="grid grid-cols-3 gap-10">
          {Array.from({ length: 5 })
            .fill('')
            ?.map((_, index) => {
              return (
                <BoxDashboardReportCustomer
                  title="Tổng số khách hàng được chăm trong tuần"
                  key={index}
                />
              );
            })}
        </div>

        <PaperHeading title="Doanh số theo khách hàng" />
        <ReactTableGridCustom
          columns={columnTableDashboardProductSales()}
          data={[] as any}
        />
      </Paper>

      <Paper className="space-y-9">
        <PaperHeading title="Công việc giao cho nhân viên" />
        <ReactTableGridCustom
          columns={columnTableDashboardDeliverEmployee()}
          data={[] as any}
        />

        <PaperHeading title="Danh sách công việc nội bộ" />
        <ReactTableGridCustom
          columns={columnTableDashboardPrivateJob()}
          data={[] as any}
        />
      </Paper>

      <Paper className="flex gap-4">
        <PaperItem className="flex-1 space-y-4 flex flex-col">
          <PaperHeading
            className="[&>h2]:text-base"
            title="Biểu đồ DOANH THU THEO CHI NHÁNH (PHÒNG BAN)"
          />

          <ChartLineBranch />
        </PaperItem>

        <PaperItem className="w-96">
          <PaperHeading
            className="[&>h2]:text-base"
            title="TOP DANH THU THEO ĐỘI NHÓM"
          />

          <div className="mt-5 flex flex-col gap-2 items-center">
            <Image src={imagePath.top1} alt="top1" width={200} height={150} />
            <h3
              className="text-2xl font-bold uppercase mt-3 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, #FFDA9C 0%, #8C5020 100%)',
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
            <span className="text-sm font-medium">
              (Chi nhánh 1 - Phòng ban 1)
            </span>
          </div>
        </PaperItem>

        <PaperHeading title="Top doanh thu cá nhân" />
        <ReactTableGridCustom
          columns={columnTableDashboardRankSaler()}
          data={[] as any}
        />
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

export default DashboardCEO;

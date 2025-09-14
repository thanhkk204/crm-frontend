import Image from 'next/image';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Paper, PaperHeading, PaperItem } from '@/components/ui/paper';
import {
  columnTableDashboardProduct,
  columnTableDashboardRankSaler,
} from '@/configs/columns/dashboard';
import { dataFakeProduct } from '@/configs/fake-data';
import { imagePath } from '@/configs/image-path';
import { numberMoneyVND } from '@/utils/functions';
import ChartLineBranch from '../chart-line-branch';

const OverviewCEOPersonal = () => {
  return (
    <Paper className="space-y-9">
      <div className="flex gap-4 max-lg:flex-col">
        <PaperItem className="flex-1 space-y-4 flex flex-col max-lg:flex-wrap">
          <PaperHeading
            className="[&>h2]:text-base"
            title="Biểu đồ DOANH THU THEO CHI NHÁNH (PHÒNG BAN)"
            hiddenBorder
          />

          <ChartLineBranch />
        </PaperItem>

        <PaperItem className="xl:w-96 max-xl:w-5/12 max-lg:w-full">
          <PaperHeading
            className="[&>h2]:text-base"
            title="TOP DANH THU THEO ĐỘI NHÓM"
            hiddenBorder
          />

          <div className="mt-5 flex flex-col gap-2 items-center">
            <Image
              src={imagePath.top1}
              alt="top1"
              width={200}
              height={150}
              draggable={false}
            />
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
      </div>

      <div className="flex gap-4 max-lg:flex-col">
        <div className="flex-1 flex flex-col max-lg:flex-wrap">
          <PaperHeading title="Top doanh thu cá nhân" hiddenBorder />
          <ReactTableGridCustom
            columns={columnTableDashboardRankSaler()}
            data={[] as any}
            hiddenPagination
          />
        </div>

        <div className="xl:w-96 max-xl:w-5/12 max-lg:w-full">
          <PaperHeading title="Doanh số theo sản phẩm" hiddenBorder />
          <ReactTableGridCustom
            columns={columnTableDashboardProduct()}
            rankSTT
            data={dataFakeProduct}
            total={dataFakeProduct?.length}
            hiddenPagination
          />
        </div>
      </div>
    </Paper>
  );
};

export default OverviewCEOPersonal;

/* eslint-disable react/no-array-index-key */
import { Paper, PaperHeading, PaperIconWapper } from '@/components/ui/paper';
import { imagePath } from '@/configs/image-path';
import { numberMoneyVND } from '@/utils/functions';
import {
  CalendarDays,
  House,
  NotebookPen,
  NotebookText,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import BoxDashboardChannel from '../box-dashboard-channel';
import BoxDashboardLead from '../box-dashboard-lead';

const arrLead = [
  'Số lead',
  'Số lead chuyển đổi dùng thử',
  'Số lead cần cs trong ngày',
  'Tỷ lệ chốt sale',
  'Số lead chuyển đôi mua hàng',
  'Số lead đã cs trong ngày',
];

const OverviewCEO = () => {
  return (
    <div className="grid grid-cols-2 gap-5">
      <Paper>
        <PaperHeading Icon={House} title="Doanh số toàn công ty" />
      </Paper>

      <Paper className="space-y-3">
        <PaperHeading
          Icon={CalendarDays}
          title="Lịch làm việc hôm nay (4 công việc)"
        />
      </Paper>

      <div className="space-y-5 flex flex-col">
        <Paper className="grid grid-cols-2 gap-4">
          <BoxDashboardChannel
            startContent={(
              <Image
                src={imagePath.fb}
                alt="FB"
                width={22}
                height={22}
                quality={100}
              />
            )}
          />
          <BoxDashboardChannel
            startContent={(
              <Image
                src={imagePath.yt}
                alt="FB"
                width={22}
                height={22}
                quality={100}
              />
            )}
          />
          <BoxDashboardChannel
            startContent={(
              <Image
                src={imagePath.tk}
                alt="FB"
                width={22}
                height={22}
                quality={100}
              />
            )}
          />
          <BoxDashboardChannel
            startContent={(
              <Image
                src={imagePath.zl}
                alt="FB"
                width={22}
                height={22}
                quality={100}
              />
            )}
          />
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
                    <div className="flex items-center gap-5">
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
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Paper>
          <PaperHeading title="Lead cần làm việc" Icon={NotebookText} />
          <div className="mt-5 space-y-2">
            {arrLead?.map((item, index) => {
              const value = Math.floor(Math.random() * 100) + 2;
              return (
                <BoxDashboardLead title={item} key={index} value={value} />
              );
            })}
          </div>
        </Paper>

        <Paper>
          <PaperHeading title="Top doanh số" Icon={NotebookText} />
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
        </Paper>
      </div>
    </div>
  );
};

export default OverviewCEO;

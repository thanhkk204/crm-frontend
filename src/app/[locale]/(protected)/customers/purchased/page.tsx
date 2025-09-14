/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import { useState } from 'react';
import { PiUpload } from 'react-icons/pi';
import { RiUserAddLine } from 'react-icons/ri';
import ButtonActionFilter from '@/components/button-actions/button-action-filter';
import ButtonActionShowHideColumns from '@/components/button-actions/button-action-show-hide-columns';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { GiftIcon } from '@/components/icons';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Paper, PaperHeading } from '@/components/ui/paper';
import {
  columnsTableCustomerTypePurchased,
  columnsTableGenBehavior,
  columnsTableGenBill,
  columnsTableGenSales,
  columnsTableStopService,
} from '@/configs/columns/customers';
import { cn } from '@/utils/cn';

const tabList = [
  {
    text: 'PHÂN LOẠI THEO DOANH SỐ',
    active: 'sales',
  },
  {
    text: 'PHÂN LOẠI THEO BILL',
    active: 'bill',
  },
  {
    text: 'PHÂN LOẠI THEO HÀNH VI',
    active: 'behavior',
  },
  {
    text: 'NGỪNG DỊCH VỤ',
    active: 'stopService',
  },
];

const PurchasedPage = () => {
  const [currentActive, setCurrentActive] = useState('sales');

  const handleActive = (active: string) => {
    setCurrentActive(active);
  };

  return (
    <div className="space-y-5">
      <Paper className="p-4">
        <div className="flex items-center justify-end gap-4">
          <div className="flex items-center gap-4">
            <DatePickerV2Field
              placeholder="Chọn thời gian"
              numberOfMonths={2}
              classWapper="w-[200px]"
              hiddenTime
            />
            <Button variant="outline">
              <PiUpload />
              Up load KH
            </Button>
            <Button variant="outline">
              <RiUserAddLine />
              Thêm mới
            </Button>
            <div className="flex items-center gap-2">
              <ButtonActionShowHideColumns />
              <ButtonActionFilter />
              <Button size="icon">
                <GiftIcon className="text-white" size={22} />
              </Button>
            </div>
          </div>
        </div>
      </Paper>

      <Paper className="space-y-7">
        <div className="border-b-[1px] flex gap-10 max-md:px-6 max-530:px-0 max-530:gap-2 md:px-24">
          {tabList?.map((tab) => {
            const isActive = tab?.active === currentActive;
            return (
              <div
                key={tab?.active}
                className={cn(
                  'max-md:text-sm max-md:h-[40px] h-[50px] flex items-center justify-center px-9 font-medium rounded-tl-2xl rounded-tr-2xl cursor-pointer transition-all duration-300',
                  isActive
                    ? 'bg-primary text-white'
                    : 'bg-[#F4F4F4] text-primary hover:text-white hover:bg-primary',
                )}
                onClick={() => handleActive(tab?.active)}
              >
                {tab?.text}
              </div>
            );
          })}
        </div>
        {currentActive === 'sales' && (
          <>
            <div>
              <PaperHeading title="Phân hạng doanh thu" hiddenBorder />
              <ReactTableGridCustom
                columns={columnsTableGenSales()}
                data={[] as any}
                hiddenSTT
              />
            </div>

            <div>
              <PaperHeading title="Phân hạng doanh thu" hiddenBorder />
              <ReactTableGridCustom
                columns={columnsTableGenSales()}
                data={[] as any}
                hiddenSTT
              />
            </div>

            <div>
              <PaperHeading title="Phân hạng doanh thu" />
              <ReactTableGridCustom
                columns={columnsTableCustomerTypePurchased()}
                data={[] as any}
              />
            </div>
          </>
        )}

        {currentActive === 'bill' && (
          <>
            <div>
              <PaperHeading title="Phân hạng theo bill" hiddenBorder />
              <ReactTableGridCustom
                columns={columnsTableGenBill()}
                data={[] as any}
                hiddenSTT
              />
            </div>

            <div>
              <PaperHeading title="Phân tích theo tỷ lệ" hiddenBorder />
              <ReactTableGridCustom
                columns={columnsTableGenBill()}
                data={[] as any}
                hiddenSTT
              />
            </div>

            <div>
              <PaperHeading
                title="Danh sách khách hàng theo phân loại bill"
                hiddenBorder
              />
              <ReactTableGridCustom
                columns={columnsTableCustomerTypePurchased()}
                data={[] as any}
              />
            </div>
          </>
        )}

        {currentActive === 'behavior' && (
          <>
            <div>
              <PaperHeading title="Phân tích KH theo hành vi" hiddenBorder />
              <ReactTableGridCustom
                columns={columnsTableGenBehavior()}
                data={[] as any}
                hiddenSTT
              />
            </div>

            <div>
              <PaperHeading title="Phân tích theo tỷ lệ (%)" hiddenBorder />
              <ReactTableGridCustom
                columns={columnsTableGenBehavior()}
                data={[] as any}
                hiddenSTT
              />
            </div>

            <div>
              <PaperHeading
                title="Danh sách khách hàng theo phân loại HÀNH VI"
                hiddenBorder
              />
              <ReactTableGridCustom
                columns={columnsTableCustomerTypePurchased()}
                data={[] as any}
              />
            </div>
          </>
        )}

        {currentActive === 'stopService' && (
          <>
            <div className="flex justify-end items-center">
              <DatePickerV2Field
                placeholder="Chọn thời gian"
                numberOfMonths={2}
                classWapper="w-[200px]"
                hiddenTime
              />
            </div>
            <div>
              <ReactTableGridCustom
                columns={columnsTableStopService()}
                data={[] as any}
              />
            </div>
          </>
        )}
      </Paper>
    </div>
  );
};

export default PurchasedPage;

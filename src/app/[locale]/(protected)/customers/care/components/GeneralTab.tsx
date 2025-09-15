'use client';
import Image from 'next/image';
import ButtonActionFilter from '@/components/button-actions/button-action-filter';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Paper } from '@/components/ui/paper';
import { columnTableCustomersCare } from '@/configs/columns/customers';
import { dataFakeCustomerCare } from '@/configs/fake-data';
import { imagePath } from '@/configs/image-path';

const GeneralTab = () => {
  return (
    <Paper>
      <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
        <div className="flex items-center gap-4 flex-wrap">
          <SelectField options={[]} placeholder="Dịch vụ" />
          <SelectField options={[]} placeholder="Trạng thái liên hệ" />
          <InputFilter />
          <Button className="w-12 px-0">
            <Image
              src={imagePath.reloadIcon}
              alt="reload"
              width={22}
              height={22}
            />
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <ButtonActionFilter />
          </div>
          <DatePickerV2Field
            placeholder="Chọn thời gian"
            numberOfMonths={2}
            classWapper="w-[200px]"
            hiddenTime
          />
        </div>
      </div>
      <ReactTableGridCustom
        columns={columnTableCustomersCare()}
        data={dataFakeCustomerCare as any}
        total={5}
        page={1}
        limit={5}
      />
    </Paper>
  );
};

export default GeneralTab;

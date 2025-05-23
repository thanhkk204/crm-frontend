'use client';
import type { PersonEdge } from '@/generated/graphql';
import ButtonActionFilter from '@/components/button-actions/button-action-filter';
import ButtonActionShowHideColumns from '@/components/button-actions/button-action-show-hide-columns';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { GiftIcon } from '@/components/icons';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Paper } from '@/components/ui/paper';
import { columnTableCustomers } from '@/configs/columns/customers';
import { OrderByDirection, useFindManyPeopleQuery } from '@/generated/graphql';
import { PiUpload } from 'react-icons/pi';
import { RiUserAddLine } from 'react-icons/ri';

const CustomersPage = () => {
  const { data } = useFindManyPeopleQuery({
    variables: {
      filter: {},
      orderBy: [
        {
          position: OrderByDirection.AscNullsFirst,
        },
      ],
    },
  });

  const customers = data?.people?.edges?.map((edge: PersonEdge) => edge.node) || [];
  const totalCount = data?.people?.totalCount || 0;

  return (
    <Paper>
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-4 [&>*]:w-52">
          <SelectField options={[]} placeholder="Nhóm khách hàng" />
          <SelectField options={[]} placeholder="Chọn người phụ Trách" />
          <InputFilter classWapper="!w-80" />
        </div>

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
            <Button size="icon"><GiftIcon className="text-white" size={22} /></Button>
          </div>
        </div>
      </div>
      <ReactTableGridCustom
        columns={columnTableCustomers()}
        data={customers}
        total={totalCount}
        page={1}
        limit={50}
      />
    </Paper>
  );
};

export default CustomersPage;

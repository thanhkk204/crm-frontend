'use client';
import ButtonActionAdd from '@/components/button-actions/button-action-add';
import ButtonActionFilter from '@/components/button-actions/button-action-filter';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import LinkLanguage from '@/components/ui/link-language';
import { Paper } from '@/components/ui/paper';
import { columnTableCustomersCareTicket } from '@/configs/columns/customers';
import { dataFakeCustomerCareTicket } from '@/configs/fake-data';
import { routerPath } from '@/configs/router-path';

// export const metadata = {
//   title: 'Chăm Sóc Khách hàng',
//   description: 'Chăm Sóc Khách hàng',
// };

const CustomersCareTicketPage = () => {
  // const { id } = use(params);

  return (
    <div className="flex flex-col gap-4">
      <Paper>
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-4">
            <LinkLanguage
              href={routerPath.customerCare}
              className="text-primary font-bold"
            >
              <Button variant="tertiary" size="sm" className="text-primary">
                Quay lại Lịch sử chăm sóc khách hàng - Khách hàng 1
              </Button>
            </LinkLanguage>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <ButtonActionAdd />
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
          columns={columnTableCustomersCareTicket()}
          data={dataFakeCustomerCareTicket as any}
          total={5}
        />
      </Paper>
    </div>
  );
};

export default CustomersCareTicketPage;

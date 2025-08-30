'use client';
import ButtonActionFilter from '@/components/button-actions/button-action-filter';
import ButtonActionShowHideColumns from '@/components/button-actions/button-action-show-hide-columns';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { GiftIcon } from '@/components/icons';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { useShowHideColumn } from '@/components/react-table-grid-custom/hooks';
import { Button } from '@/components/shadcn-ui/button';
import { Paper } from '@/components/ui/paper';
import { TabItem, Tabs } from '@/components/ui/tabs';
import { columnTableCustomers } from '@/configs/columns/customers';
import { dataFakeCustomer } from '@/configs/fake-data';
import { useCallback, useState } from 'react';
import { PiUpload } from 'react-icons/pi';
import { RiUserAddLine } from 'react-icons/ri';

const tabsList = [
  { active: 'data', title: 'DATA KHÁCH HÀNG MỚI' },
  { active: 'advise', title: 'KHÁCH HÀNG ĐANG TƯ VẤN' },
];

const NotPurchasedCustomer = () => {
  const [currentTab, setCurrentTab] = useState('data');

  const handleActiveTab = useCallback((active: string) => {
    setCurrentTab(active);
  }, []);

  const {
    newShowhideColumns,
    hiddenColumns,
    changeHiddenColumn,
    columnsTable,
  } = useShowHideColumn({
    columns: columnTableCustomers(),
    nameLocal: 'test',
  });

  return (
    <div className="space-y-5">
      <Paper className="p-4">
        <div className="flex items-center justify-between gap-4">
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
              <ButtonActionShowHideColumns
                columns={newShowhideColumns}
                hiddenColumns={hiddenColumns}
                changeHiddenColumn={changeHiddenColumn}
              />
              <ButtonActionFilter />
              <Button size="icon">
                <GiftIcon className="text-white" size={22} />
              </Button>
            </div>
          </div>
        </div>
      </Paper>
      <Paper className="space-y-5">
        <Tabs>
          {tabsList?.map((item) => {
            return (
              <TabItem
                key={item?.active}
                active={item?.active === currentTab}
                onClick={() => handleActiveTab(item?.active)}
              >
                {item?.title}
              </TabItem>
            );
          })}
        </Tabs>
        <ReactTableGridCustom
          enableVirtualization
          columns={columnsTable}
          data={dataFakeCustomer}
          total={dataFakeCustomer?.length}
          page={1}
          limit={50}
        />
      </Paper>
    </div>
  );
};

export default NotPurchasedCustomer;

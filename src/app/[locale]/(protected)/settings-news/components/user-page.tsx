'use client';
/* eslint-disable react-refresh/only-export-components */
import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import StatisticsCard from '@/components/tasks/statistics-card';
import { columnTableAccount } from '@/configs/columns/settings';
import { IconFilter, IconPlus } from '@tabler/icons-react';

export const statisticsCardFakeData: StatisticsCardProps[] = [
  {
    title: 'Tổng người dùng',
    value: 2,
    color: 'blue',
    icon: 'IconUsers',
  },
  {
    title: 'Đang hoạt động',
    value: 2,
    color: 'green',
    icon: 'IconRefresh',
  },
  {
    title: 'Đã bật 2FA',
    value: 1,
    color: 'yellow',
    icon: 'IconShield',
  },
  {
    title: 'Online hôm nay',
    value: 0,
    color: 'purple',
    icon: 'IconActivity',
  },
];

export type AccountRow = {
  user: {
    name: string;
    email: string;
    username: string;
  };
  role: string;
  department: string;
  team: string;
  status: { label: string; color: string };
  lastLogin: string;
  twoFA: { enabled: boolean; label: string; color: string };
  actions?: any;
};

export const accountFakeData: AccountRow[] = [
  {
    user: {
      name: 'Quản trị viên',
      email: 'admin@company.com',
      username: '@admin',
    },
    role: 'Quản trị viên',
    department: 'IT',
    team: 'Hệ thống',
    status: { label: 'Hoạt động', color: 'green' },
    lastLogin: '08:30:00 11/6/2025',
    twoFA: { enabled: true, label: 'Bật', color: 'green' },
    actions: {},
  },
  {
    user: {
      name: 'Nguyễn Văn An',
      email: 'an.nguyen@company.com',
      username: '@an.nguyen',
    },
    role: 'Nhân viên',
    department: 'Kinh doanh',
    team: 'Sales Team A',
    status: { label: 'Hoạt động', color: 'green' },
    lastLogin: '09:15:00 10/6/2025',
    twoFA: { enabled: false, label: 'Tắt', color: 'gray' },
    actions: {},
  },
  {
    user: {
      name: 'Trần Thị Bình',
      email: 'binh.tran@company.com',
      username: '@binh.tran',
    },
    role: 'Trưởng phòng',
    department: 'Kinh doanh',
    team: 'Sales Team B',
    status: { label: 'Hoạt động', color: 'green' },
    lastLogin: '17:45:00 09/6/2025',
    twoFA: { enabled: true, label: 'Bật', color: 'green' },
    actions: {},
  },
  {
    user: {
      name: 'Lê Minh Chánh',
      email: 'chanh.le@company.com',
      username: '@chanh.le',
    },
    role: 'Nhân viên',
    department: 'Marketing',
    team: 'Marketing Team',
    status: { label: 'Tạm nghỉ', color: 'yellow' },
    lastLogin: '11:00:00 08/6/2025',
    twoFA: { enabled: false, label: 'Tắt', color: 'gray' },
    actions: {},
  },
  {
    user: {
      name: 'Phạm Thị Dung',
      email: 'dung.pham@company.com',
      username: '@dung.pham',
    },
    role: 'Nhân sự',
    department: 'Nhân sự',
    team: 'HR Team',
    status: { label: 'Hoạt động', color: 'green' },
    lastLogin: '14:20:00 07/6/2025',
    twoFA: { enabled: true, label: 'Bật', color: 'green' },
    actions: {},
  },
];

const UserPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Quản lý người dùng"
        description="Tạo, chỉnh sửa và phân quyền người dùng"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Thêm người dùng
          </Button>
        </div>
      </TitleWithDescription>

      <Card className="flex items-center gap-5 [&>:not(:last-child)]:flex-1 p-4 rounded-sm">
        <InputFilter placeholder="Tìm kiếm người dùng..." />
        <SelectField options={[]} placeholder="Quản trị viên" />
        <SelectField options={[]} placeholder="Hoạt động" />
        <Button variant="outline">
          <IconFilter size={18} />
          {' '}
          Lọc nâng cao
        </Button>
      </Card>

      <ReactTableGridCustom
        data={accountFakeData}
        total={accountFakeData?.length}
        columns={columnTableAccount()}
        rowHeight={70}
        headerRowHeight={45}
        hiddenPagination
      />

      <div className="grid grid-cols-4 gap-3">
        {statisticsCardFakeData?.map((card, index) => {
          const key = `${index}`;
          return (
            <StatisticsCard
              key={key}
              suffix=""
              {...card}
            />
          );
        })}
      </div>
    </div>
  );
};

export default UserPage;

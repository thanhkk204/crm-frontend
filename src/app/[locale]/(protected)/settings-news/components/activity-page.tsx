'use client';
import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import { IconDownload, IconFilter, IconUser } from '@tabler/icons-react';
import { DatePickerField } from '@/components/custom-fields/date-picker-field';
import { SelectField } from '@/components/custom-fields/select-field';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import StatisticsCard from '@/components/tasks/statistics-card';

// Dữ liệu mẫu thống kê tổng quan
const summaryStats: StatisticsCardProps[] = [
  { title: 'Tổng hoạt động', value: 5, icon: 'IconTrendingUp', color: 'blue' },
  { title: 'Hôm nay', value: 0, icon: 'IconCalendar', color: 'green' },
  {
    title: 'Người dùng hoạt động',
    value: 4,
    icon: 'IconUsersGroup',
    color: 'purple',
  },
  {
    title: 'Module phổ biến',
    value: 'leads',
    icon: 'IconChartBar',
    color: 'orange',
  },
];

// Dữ liệu mẫu nhật ký hoạt động
const activityLogs = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    role: 'sales',
    status: 'Thành công',
    statusColor: 'bg-blue-600',
    action: 'Tạo lead mới: Trần Thị C',
    module: 'leads',
    ip: '192.168.1.100',
    device: 'Chrome/Windows',
    logId: 'lead_123',
    time: '15:30:00 11/6/2025',
    icon: <IconUser size={20} className="text-blue-500" />,
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    role: 'manager',
    status: 'Thành công',
    statusColor: 'bg-blue-600',
    action:
      'Cập nhật trạng thái deal #456 từ "Đàm phán" thành "Đóng thành công"',
    module: 'deals',
    ip: '192.168.1.101',
    device: 'Firefox/Windows',
    logId: 'deal_456',
    time: '14:20:00 11/6/2025',
    icon: <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />,
  },
  {
    id: '3',
    name: 'Nguyễn Văn An',
    role: 'sales',
    status: 'Thành công',
    statusColor: 'bg-blue-600',
    action: 'Xuất danh sách khách hàng (50 records)',
    module: 'customers',
    ip: '192.168.1.100',
    device: 'Chrome/Windows',
    logId: 'customer_export',
    time: '13:45:00 11/6/2025',
    icon: <span className="w-3 h-3 rounded-full bg-purple-500 inline-block" />,
  },
  {
    id: '4',
    name: 'Lê Minh Chánh',
    role: 'sales',
    status: 'Thành công',
    statusColor: 'bg-blue-600',
    action: 'Xem báo cáo doanh số tháng 6',
    module: 'reports',
    ip: '192.168.1.102',
    device: 'Safari/MacOS',
    logId: 'report_789',
    time: '12:30:00 11/6/2025',
    icon: <span className="w-3 h-3 rounded-full bg-orange-500 inline-block" />,
  },
  {
    id: '5',
    name: 'Phạm Thị Dung',
    role: 'admin',
    status: 'Thành công',
    statusColor: 'bg-blue-600',
    action: 'Cập nhật quyền cho người dùng Nguyễn Văn An',
    module: 'users',
    ip: '192.168.1.103',
    device: 'Chrome/Windows',
    logId: 'user_1',
    time: '11:15:00 11/6/2025',
    icon: <span className="w-3 h-3 rounded-full bg-gray-500 inline-block" />,
  },
];

const filterOptions = {
  module: [
    { value: '22', label: 'Tất cả module' },
    { value: 'leads', label: 'Leads' },
    { value: 'deals', label: 'Deals' },
    { value: 'customers', label: 'Customers' },
    { value: 'reports', label: 'Reports' },
    { value: 'users', label: 'Users' },
  ],
  action: [
    { value: '22', label: 'Tất cả hành động' },
    { value: 'create', label: 'Tạo mới' },
    { value: 'update', label: 'Cập nhật' },
    { value: 'export', label: 'Xuất dữ liệu' },
    { value: 'view', label: 'Xem' },
  ],
  user: [
    { value: '22', label: 'Tất cả người dùng' },
    { value: 'an', label: 'Nguyễn Văn An' },
    { value: 'binh', label: 'Trần Thị Bình' },
    { value: 'chanh', label: 'Lê Minh Chánh' },
    { value: 'dung', label: 'Phạm Thị Dung' },
  ],
};

const ActivityPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Nhật ký hoạt động người dùng"
        description="Theo dõi và kiểm soát mọi hoạt động trong hệ thống"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button variant="outline">
            <IconDownload size={16} />
            Xuất nhật ký
          </Button>

          <Button variant="outline">
            <IconFilter size={16} />
            Lọc nâng cao
          </Button>
        </div>
      </TitleWithDescription>

      <div className="space-y-5">
        {/* Thống kê tổng quan */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {summaryStats.map((stat, idx) => {
            const key = `${idx}`;
            return (
              <StatisticsCard
                key={key}
                title={stat?.title}
                value={stat?.value}
                color={stat?.color as any}
                icon={stat?.icon as any}
                suffix=""
              />
            );
          })}
        </div>

        {/* Bộ lọc */}
        <Card className="p-6 mb-2">
          <TitleWithDescription
            title="Bộ lọc"
            classNameTitle="text-base"
            className="space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <SelectField
                options={filterOptions.module}
                label="Module"
                placeholder="Tất cả module"
              />
              <SelectField
                options={filterOptions.action}
                label="Hành động"
                placeholder="Tất cả hành động"
              />
              <SelectField
                options={filterOptions.user}
                label="Người dùng"
                placeholder="Tất cả người dùng"
              />
              <DatePickerField label="Ngày" placeholder="Chọn ngày" />
            </div>
          </TitleWithDescription>
        </Card>

        {/* Danh sách nhật ký hoạt động */}
        <Card className="p-6">
          <TitleWithDescription
            title={`Nhật ký hoạt động (${activityLogs.length})`}
            description="Danh sách chi tiết các hoạt động trong hệ thống"
            className="space-y-5"
            classNameTitle="text-base"
          >
            {activityLogs.map(log => (
              <div
                key={log.id}
                className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg px-4 py-3 bg-white"
              >
                <div className="flex items-center gap-2">
                  {log.icon}
                  <span className="font-semibold">{log.name}</span>
                  <span className="ml-2 px-2 py-0.5 rounded bg-gray-100 text-xs font-medium text-gray-600">
                    {log.role}
                  </span>
                  <span
                    className={`ml-2 px-2 py-0.5 rounded text-xs font-medium text-white ${log.statusColor}`}
                  >
                    {log.status}
                  </span>
                </div>
                <div className="text-sm text-gray-700 mt-1 md:mt-0">
                  {log.action}
                </div>
                <div className="flex flex-col md:flex-row md:items-center gap-2 text-xs text-gray-500 mt-1 md:mt-0">
                  <span>
                    Module:
                    {log.module}
                  </span>
                  <span>
                    IP:
                    {log.ip}
                  </span>
                  <span>
                    Thiết bị:
                    {log.device}
                  </span>
                  <span>
                    ID:
                    {log.logId}
                  </span>
                </div>
                <div className="text-sm text-gray-500 mt-1 md:mt-0 min-w-[180px] text-right">
                  {log.time}
                </div>
              </div>
            ))}
          </TitleWithDescription>
        </Card>
      </div>
    </div>
  );
};

export default ActivityPage;

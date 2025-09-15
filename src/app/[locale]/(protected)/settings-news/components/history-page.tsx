import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import { DatePickerField } from '@/components/custom-fields/date-picker-field';
import { SelectField } from '@/components/custom-fields/select-field';
import TitleWithDescription from '@/components/design/title-with-description';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import StatisticsCard from '@/components/tasks/statistics-card';
import { IconPlus, IconUser } from '@tabler/icons-react';

const summaryStats: StatisticsCardProps[] = [
  { title: 'Tổng thay đổi', value: 5, icon: 'IconHistory', color: 'blue' },
  { title: 'Hôm nay', value: 0, icon: 'IconCalendar', color: 'green' },
  { title: 'Admin thực hiện', value: 4, icon: 'IconShield', color: 'purple' },
  { title: 'Thành công', value: 6, icon: 'IconCheckbox', color: 'orange' },
];

const statusColor = {
  success: 'bg-blue-600 text-white',
  error: 'bg-red-600 text-white',
};

// types
type HistoryLog = {
  id: string;
  type: string; // Quản lý người dùng, Phân quyền, ...
  status: 'success' | 'error';
  title: string;
  actor: { name: string; role: string };
  affected: string;
  before: string;
  after: string;
  ip: string;
  time: string;
};

// fake data
const historyLogs: HistoryLog[] = [
  {
    id: '1',
    type: 'Quản lý người dùng',
    status: 'success',
    title: 'Tạo tài khoản người dùng mới: Nguyễn Văn E',
    actor: { name: 'Phạm Thị Dung', role: 'admin' },
    affected: 'user_5',
    before: 'Không có',
    after: `{
  "name": "Nguyễn Văn E",
  "role": "sales",
  "email": "nguyenvane@company.com",
  "status": "active"
}`,
    ip: '192.168.1.103',
    time: '16:30:00 11/6/2025',
  },
  {
    id: '2',
    type: 'Phân quyền',
    status: 'success',
    title: 'Cập nhật quyền cho vai trò "Sales": thêm quyền xuất báo cáo',
    actor: { name: 'Phạm Thị Dung', role: 'admin' },
    affected: 'role_sales',
    before: `{
  "reports": {
    "export": false
  }
}`,
    after: `{
  "reports": {
    "export": true
  }
}`,
    ip: '192.168.1.103',
    time: '15:45:00 11/6/2025',
  },
];

const HistoryPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Lịch sử hệ thống"
        description="Theo dõi tất cả thay đổi cấu hình và cài đặt hệ thống"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button variant="outline">
            <IconPlus size={16} />
            Xuất lịch sử
          </Button>

          <Button variant="outline">
            <IconPlus size={16} />
            Làm mới
          </Button>
        </div>
      </TitleWithDescription>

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
          description="Lọc lịch sử theo danh mục và người thực hiện"
          classNameTitle="text-base"
          className="space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SelectField
              options={[]}
              label="Danh mục"
              placeholder="Tất cả danh mục"
            />
            <SelectField
              options={[]}
              label="Người thực hiện"
              placeholder="Tất cả người dùng"
            />
            <DatePickerField label="Ngày" placeholder="Chọn ngày" />
          </div>
        </TitleWithDescription>
      </Card>

      <Card className="p-6 space-y-5">
        <TitleWithDescription
          title="Dòng thời gian lịch sử (6)"
          description="Theo dõi chi tiết các thay đổi hệ thống theo thời gian"
          classNameTitle="text-base"
        />
        <div className="space-y-6">
          {historyLogs.map(log => (
            <Card
              key={log.id}
              className="p-5 flex flex-col md:flex-row md:justify-between gap-4"
            >
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <IconUser size={24} className="text-blue-500" />
                  <Badge variant="outline">{log.type}</Badge>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium ${statusColor[log.status]}`}
                  >
                    {log.status === 'success' ? 'Thành công' : 'Lỗi'}
                  </span>
                </div>
                <div className="font-semibold text-base">{log.title}</div>
                <div className="text-sm text-gray-600">
                  Thực hiện bởi:
                  {' '}
                  <span className="font-medium">{log.actor.name}</span>
                  <Badge className="ml-2" variant="secondary">
                    {log.actor.role}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  Đối tượng bị ảnh hưởng:
                  {' '}
                  <Badge variant="outline">{log.affected}</Badge>
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  Chi tiết thay đổi:
                </div>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-1">Trước:</div>
                    <pre className="bg-gray-50 rounded p-2 text-xs overflow-x-auto">
                      {log.before}
                    </pre>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-1">Sau:</div>
                    <pre className="bg-gray-50 rounded p-2 text-xs overflow-x-auto">
                      {log.after}
                    </pre>
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-2">
                  IP:
                  {log.ip}
                </div>
              </div>
              <div className="min-w-[180px] text-right text-sm text-gray-500">
                {log.time}
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default HistoryPage;

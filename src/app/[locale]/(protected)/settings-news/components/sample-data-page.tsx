/* eslint-disable react-refresh/only-export-components */
import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import { IconPlus } from '@tabler/icons-react';
import { Copy, Edit, Eye, MoreHorizontal } from 'lucide-react';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import StatisticsCard from '@/components/tasks/statistics-card';
// types.ts
export type SampleData = {
  id: string;
  type: string;
  name: string;
  status: 'active' | 'inactive';
  description: string;
  requiredFields: string[];
  customFields: string[];
  teams: string[];
  usage: number;
  successRate: number;
  updatedAt: string;
};

// fakeData.ts
export const sampleDataList: SampleData[] = [
  {
    id: '1',
    type: 'Lead',
    name: 'Lead Zalo OA',
    status: 'active',
    description: 'Mẫu cho lead từ Zalo OA',
    requiredFields: ['name', 'phone'],
    customFields: ['sở_thích', 'khu_vực'],
    teams: ['team_a', 'team_b'],
    usage: 234,
    successRate: 89,
    updatedAt: '07:00:00 1/6/2025',
  },
  {
    id: '2',
    type: 'Đơn hàng',
    name: 'Đơn hàng VIP',
    status: 'active',
    description: 'Mẫu cho đơn hàng khách VIP',
    requiredFields: ['customer', 'product', 'value'],
    customFields: ['ghi_chú_vip', 'hình_thức_thanh_toán'],
    teams: ['vip_team'],
    usage: 234,
    successRate: 89,
    updatedAt: '07:00:00 20/5/2025',
  },
  {
    id: '3',
    type: 'Khách hàng',
    name: 'Khách hàng Doanh nghiệp',
    status: 'active',
    description: 'Mẫu cho khách hàng doanh nghiệp',
    requiredFields: ['company_name', 'contact_person', 'email', 'tax_code'],
    customFields: ['quy_mô_công_ty', 'lĩnh_vực'],
    teams: ['enterprise_team'],
    usage: 234,
    successRate: 89,
    updatedAt: '07:00:00 15/5/2025',
  },
];

export const SampleDataStats: StatisticsCardProps[] = [
  {
    title: 'Mẫu Lead',
    value: 1,
    color: 'blue',
    icon: 'IconUsers',
  },
  {
    title: 'Mẫu đơn hàng',
    value: 1,
    color: 'green',
    icon: 'IconShoppingCart',
  },
  {
    title: 'Tin nhắn hôm nay',
    value: 1,
    color: 'purple',
    icon: 'IconUserCog',
  },
];

export const Badge = ({
  children,
  color = 'gray',
}: {
  children: React.ReactNode;
  color?: string;
}) => {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500 text-white',
    gray: 'bg-gray-100 text-gray-900',
    green: 'bg-green-100 text-green-700',
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${colorMap[color] || colorMap.gray}`}
    >
      {children}
    </span>
  );
};

const SampleDataPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Mẫu dữ liệu"
        description="Tạo và quản lý mẫu dữ liệu chuẩn hóa"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Tạo mẫu mới
          </Button>
        </div>
      </TitleWithDescription>

      <div className="grid grid-cols-3 gap-4">
        {SampleDataStats?.map((card, index) => {
          const key = `${index}`;
          return <StatisticsCard key={key} suffix="" {...card} />;
        })}
      </div>

      <Card className="p-6">
        <TitleWithDescription
          title="Danh sách mẫu"
          description="Tạo và quản lý mẫu dữ liệu chuẩn hóa"
          className="space-y-4"
          classNameTitle="text-base"
        >
          {sampleDataList.map(item => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg px-4 py-3 bg-white"
            >
              <div className="flex-1 flex flex-col md:flex-row md:items-center gap-2">
                <Badge color={item.type === 'Lead' ? 'blue' : 'gray'}>
                  {item.type}
                </Badge>
                <span className="font-semibold">{item.name}</span>
                <Badge color="green">Hoạt động</Badge>
              </div>
              <div className="flex-1 text-gray-500 text-sm">
                {item.description}
              </div>
              <div className="flex-1 flex flex-col md:flex-row gap-2 mt-2 md:mt-0">
                <div>
                  <span className="font-medium">Trường bắt buộc: </span>
                  {item.requiredFields.map(f => (
                    <Badge key={f}>{f}</Badge>
                  ))}
                </div>
                <div>
                  <span className="font-medium">Trường tùy chỉnh: </span>
                  {item.customFields.map(f => (
                    <Badge key={f}>{f}</Badge>
                  ))}
                </div>
                <div>
                  <span className="font-medium">Áp dụng cho: </span>
                  {item.teams.map(t => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 mt-2 md:mt-0">
                <Eye size={18} className="cursor-pointer" />
                <Edit size={18} className="cursor-pointer" />
                <Copy size={18} className="cursor-pointer" />
                <MoreHorizontal size={18} className="cursor-pointer" />
              </div>
            </div>
          ))}
        </TitleWithDescription>
      </Card>

      <Card className="p-6">
        <TitleWithDescription
          title="Thống kê sử dụng mẫu"
          description="Hiệu quả của các mẫu dữ liệu"
          className="space-y-4"
          classNameTitle="text-base"
        >
          {sampleDataList.map(item => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg px-4 py-3 bg-white"
            >
              <div className="flex items-center gap-2">
                <Badge color={item.type === 'Lead' ? 'blue' : 'gray'}>
                  {item.type}
                </Badge>
                <span className="font-semibold">{item.name}</span>
              </div>
              <div className="flex flex-wrap gap-4 text-gray-600 text-sm mt-2 md:mt-0">
                <span>
                  Sử dụng:
                  {item.usage}
                  {' '}
                  lần
                </span>
                <span>
                  Thành công:
                  {item.successRate}
                  %
                </span>
                <span>
                  Cập nhật:
                  {item.updatedAt}
                </span>
              </div>
            </div>
          ))}
        </TitleWithDescription>
      </Card>
    </div>
  );
};

export default SampleDataPage;

import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import {
  IconAlertTriangle,
  IconCheck,
  IconPlus,
  IconQrcode,
  IconRefresh,
  IconSettings,
} from '@tabler/icons-react';
import TitleWithDescription from '@/components/design/title-with-description';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { Switch } from '@/components/shadcn-ui/switch';
import StatisticsCard from '@/components/tasks/statistics-card';

const integrations = [
  {
    type: 'zalo',
    title: 'Zalo OA - Công ty ABC',
    subtitle: 'Zalo Official Account',
    status: 'connected',
    statusText: 'Đã kết nối',
    statusColor: 'green',
    sync: [
      { label: 'Đồng bộ Leads', enabled: true },
      { label: 'Đồng bộ Tin nhắn', enabled: true },
      { label: 'Đồng bộ Forms', enabled: true },
    ],
    frequency: '5 phút',
    autoReply: ['Zalo OA', 'Tự động'],
    lastSync: '08:30:00 11/6/2025',
    error: null,
    actions: [
      { icon: <IconSettings size={16} />, label: 'Cài đặt' },
      { icon: <IconRefresh size={16} />, label: 'Đồng bộ' },
      { icon: <IconQrcode size={16} />, label: 'QR Code', align: 'right' },
    ],
  },
  {
    type: 'facebook',
    title: 'Fanpage - Công ty ABC',
    subtitle: 'Facebook Fanpage',
    status: 'error',
    statusText: 'Lỗi',
    statusColor: 'red',
    sync: [
      { label: 'Đồng bộ Leads', enabled: true },
      { label: 'Đồng bộ Tin nhắn', enabled: true },
      { label: 'Đồng bộ Forms', enabled: false },
    ],
    frequency: '15 phút',
    autoReply: ['Facebook', 'Fanpage'],
    lastSync: '15:20:00 10/6/2025',
    error: {
      title: 'Lỗi gần đây:',
      messages: ['Token hết hạn', 'Kết nối thất bại'],
    },
    actions: [
      { icon: <IconSettings size={16} />, label: 'Cài đặt' },
      { icon: <IconRefresh size={16} />, label: 'Đồng bộ' },
      { icon: <IconQrcode size={16} />, label: 'QR Code', align: 'right' },
    ],
  },
];

// eslint-disable-next-line react-refresh/only-export-components
export const integrationStats: StatisticsCardProps[] = [
  {
    title: 'Tích hợp hoạt động',
    value: 1,
    color: 'green',
    icon: 'IconBrandZapier', // hoặc <IconZap size={20} />
  },
  {
    title: 'Leads hôm nay',
    value: 127,
    color: 'blue',
    icon: 'IconUsers',
  },
  {
    title: 'Tin nhắn hôm nay',
    value: 456,
    color: 'purple',
    icon: 'IconMessage',
  },
  {
    title: 'Lỗi cần xử lý',
    value: 2,
    color: 'red',
    icon: 'IconAlertTriangle',
  },
];

const StatusBadge = ({ status, text, color }: any) => (
  <div
    className={`flex items-center gap-1 text-xs font-medium ${color === 'green' ? 'text-green-700' : 'text-red-500'}`}
  >
    {status === 'connected' && (
      <IconCheck size={16} className="text-green-500" />
    )}
    {status === 'error' && (
      <IconAlertTriangle size={16} className="text-red-500" />
    )}
    {text}
  </div>
);

const IntegrationCard = ({ data }: any) => (
  <Card className="p-6 flex flex-col gap-2 min-w-[350px]">
    <div className="flex items-center justify-between">
      <div>
        <div className="font-semibold text-base flex items-center gap-2">
          {data.type === 'zalo' && (
            <span className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center mr-1">
              {' '}
              {/* Zalo icon placeholder */}
              {' '}
              <span className="font-bold">Z</span>
              {' '}
            </span>
          )}
          {data.type === 'facebook' && (
            <span className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center mr-1">
              {' '}
              {/* FB icon placeholder */}
              {' '}
              <span className="font-bold">f</span>
              {' '}
            </span>
          )}
          {data.title}
        </div>
        <div className="text-xs text-gray-500">{data.subtitle}</div>
      </div>
      <StatusBadge
        status={data.status}
        text={data.statusText}
        color={data.statusColor}
      />
    </div>
    <div className="flex flex-col gap-1 mt-2">
      {data.sync.map((item: any, idx: number) => {
        const key = `${idx}`;
        return (
          <div key={key} className="flex items-center justify-between">
            <span>{item.label}</span>
            <Switch checked={item.enabled} />
          </div>
        );
      })}
      <div className="flex items-center justify-between">
        <span>Tần suất đồng bộ</span>
        <Badge variant="secondary">{data.frequency}</Badge>
      </div>
      <div>
        <span>Nhận tự động</span>
        <div className="flex gap-2 mt-1">
          {data.autoReply.map((txt: string, idx: number) => {
            const key = `${idx}`;
            return (
              <Badge key={key} variant="outline">
                {txt}
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
      <span>Đồng bộ cuối:</span>
      <span>{data.lastSync}</span>
    </div>
    {data.error && (
      <div className="bg-red-100 text-red-600 text-xs rounded p-3 mt-2">
        <div className="font-medium">{data.error.title}</div>
        {data.error.messages.map((msg: string, idx: number) => {
          const key = `${idx}`;
          return <div key={key}>{msg}</div>;
        })}
      </div>
    )}
    <div className="flex items-center justify-between mt-4">
      <div className="flex gap-2">
        {data.actions
          .filter((a: any) => !a.align)
          .map((a: any, idx: number) => {
            const key = `${idx}`;
            return (
              <Button key={key} variant="outline" size="sm" className="gap-1">
                {a.icon}
                {' '}
                {a.label}
              </Button>
            );
          })}
      </div>
      <div>
        {data.actions
          .filter((a: any) => a.align === 'right')
          .map((a: any, idx: number) => {
            const key = `${idx}`;
            return (
              <Button key={key} variant="outline" size="sm" className="gap-1">
                {a.icon}
                {' '}
                {a.label}
              </Button>
            );
          })}
      </div>
    </div>
  </Card>
);

const IntegrationPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Tích hợp Zalo & Facebook"
        description="Kết nối và đồng bộ dữ liệu từ các kênh"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Thêm tích hợp
          </Button>
        </div>
      </TitleWithDescription>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {integrations.map((item, idx) => {
          const key = `${idx}`;
          return <IntegrationCard key={key} data={item} />;
        })}
      </div>

      <div className="grid grid-cols-4 gap-4">
        {integrationStats.map((stat, idx) => {
          const key = `${idx}`;
          return (
            <StatisticsCard
              key={key}
              title={stat.title}
              value={stat.value}
              color={stat.color as any}
              icon={stat.icon as any}
              suffix=""
            />
          );
        })}
      </div>

      <Card className="p-6">
        <TitleWithDescription
          title="Hướng dẫn thiết lập nhanh"
          description="Các bước cơ bản để kết nối tích hợp"
          classNameTitle="text-base"
          className="mb-5"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Zalo OA */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center">
                {/* Zalo icon placeholder */}
                <span className="font-bold">Z</span>
              </span>
              <span className="font-semibold">Thiết lập Zalo OA</span>
            </div>
            <ol className="list-decimal list-inside text-sm text-gray-800 space-y-1 pl-2">
              <li>Truy cập Zalo OA Dashboard</li>
              <li>Tạo App và lấy App ID</li>
              <li>Cấu hình Webhook URL</li>
              <li>Xác thực bằng QR Code</li>
              <li>Test kết nối và đồng bộ</li>
            </ol>
          </div>
          {/* Facebook Fanpage */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center">
                {/* Facebook icon placeholder */}
                <span className="font-bold">f</span>
              </span>
              <span className="font-semibold">Thiết lập Facebook Fanpage</span>
            </div>
            <ol className="list-decimal list-inside text-sm text-gray-800 space-y-1 pl-2">
              <li>Tạo Facebook App</li>
              <li>Cấu hình Messenger API</li>
              <li>Lấy Page Access Token</li>
              <li>Thiết lập Webhook</li>
              <li>Xác thực và test</li>
            </ol>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default IntegrationPage;

/* eslint-disable react-refresh/only-export-components */
'use client';
import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent } from '@/components/shadcn-ui/card';
import StatisticsCard from '@/components/tasks/statistics-card';
import { IconPlus } from '@tabler/icons-react';

export type SalesStage = {
  id: string | number;
  name: string;
  color: string; // mã màu hoặc tên màu
  description?: string;
  subText?: string;
  order: number;
};

export type OrderStatus = {
  id: string | number;
  name: string;
  color: string;
  description?: string;
  badges?: { label: string; color: string }[];
  icons?: React.ReactNode[];
};

export const salesStages: SalesStage[] = [
  { id: 1, name: 'Tiếp nhận', color: 'blue', description: 'Lead mới được tiếp nhận từ các kênh', subText: 'Tự chuyển sau 1 ngày', order: 1 },
  { id: 2, name: 'Tư vấn', color: 'orange', description: 'Tư vấn chi tiết cho khách hàng', order: 2 },
  { id: 3, name: 'Báo giá', color: 'purple', description: 'Gửi báo giá cho khách hàng', order: 3 },
  { id: 4, name: 'Chốt Deal', color: 'green', description: 'Chốt deal thành công', order: 4 },
];

export const orderStatuses: OrderStatus[] = [
  {
    id: 1,
    name: 'Chưa thanh toán',
    color: 'red',
    description: 'Đơn hàng chưa được thanh toán',
    badges: [
      { label: 'Thanh toán', color: 'gray' },
      { label: 'Hết hạn: 3 ngày', color: 'orange' },
    ],
    // icons: [<IconChat />, <IconBell />, ...]
  },
  {
    id: 2,
    name: 'Đã thanh toán',
    color: 'green',
    description: 'Đơn hàng đã được thanh toán',
    badges: [{ label: 'Thanh toán', color: 'gray' }],
    // icons: [<IconChat />, <IconBell />, ...]
  },
];

// Thống kê nhanh (Quick Stats)
export const quickStats: StatisticsCardProps[] = [
  {
    title: 'Tổng giai đoạn',
    value: 4,
    color: 'blue',
    icon: 'IconHierarchy', // hoặc import icon tương ứng
  },
  {
    title: 'Giai đoạn hoạt động',
    value: 4,
    color: 'green',
    icon: 'IconRefresh',
  },
  {
    title: 'Trạng thái đơn',
    value: 2,
    color: 'purple',
    icon: 'IconTarget',
  },
  {
    title: 'Tự động hóa',
    value: 1,
    color: 'orange',
    icon: 'IconBrandGoogle',
  },
];

// StageCard.tsx
const StageCard = ({ name, color, description, subText, order, onEdit, onDelete }: any) => (
  <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow border">
    <div className="flex items-center gap-3">
      <span className={`w-3 h-3 rounded-full bg-${color}-500`} />
      <div>
        <div className="font-semibold">{name}</div>
        {description && <div className="text-xs text-muted-foreground">{description}</div>}
        {subText && <div className="text-xs text-blue-500">{subText}</div>}
      </div>
    </div>
    <div className="flex items-center gap-2">
      <span className="bg-gray-100 px-2 py-1 rounded text-xs">{order}</span>
      <button type="button" onClick={onEdit}>{/* icon edit */}</button>
      <button type="button" onClick={onDelete}>{/* icon delete */}</button>
    </div>
  </div>
);

// OrderStatusCard.tsx
const OrderStatusCard = ({ name, color, description, badges, icons, onEdit, onDelete }: any) => (
  <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow border">
    <div className="flex items-center gap-3">
      <span className={`w-3 h-3 rounded-full bg-${color}-500`} />
      <div>
        <div className="font-semibold">{name}</div>
        {description && <div className="text-xs text-muted-foreground">{description}</div>}
        <div className="flex gap-2 mt-1">
          {badges?.map((b: any, i: number) => {
            const key = `${i}`;
            return <span key={key} className={`px-2 py-1 rounded text-xs bg-${b.color}-100 text-${b.color}-700`}>{b.label}</span>;
          })}
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      {icons}
      <button type="button" onClick={onEdit}>{/* icon edit */}</button>
      <button type="button" onClick={onDelete}>{/* icon delete */}</button>
    </div>
  </div>
);

const ProcessPage = () => {
  return (
    <TitleWithDescription
      title="Quản lý quy trình"
      description="Tùy chỉnh giai đoạn bán hàng và trạng thái đơn hàng"
      classNameTitle="text-xl"
      className="space-y-5"
    >
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 space-y-4">
            <TitleWithDescription
              title="Quản lý quy trình"
              description="Tùy chỉnh giai đoạn bán hàng và trạng thái đơn hàng"
              className="flex items-center justify-between gap-5"
              classNameTitle="text-base"
            >
              <Button>
                <IconPlus size={20} />
                {' '}
                Thêm giai đoạn
              </Button>
            </TitleWithDescription>

            <div className="flex flex-col gap-3">
              {salesStages?.map((item) => {
                return (
                  <StageCard
                    key={item?.id}
                    {...item}
                    onDelete={() => {}}
                    onEdit={() => {}}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 space-y-4">
            <TitleWithDescription
              title="Trạng thái đơn hàng"
              description="Quản lý trạng thái và thông báo"
              className="flex items-center justify-between gap-5"
              classNameTitle="text-base"
            >
              <Button>
                <IconPlus size={20} />
                {' '}
                Thêm trạng thái
              </Button>
            </TitleWithDescription>

            <div className="flex flex-col gap-3">
              {orderStatuses?.map((item) => {
                return (
                  <OrderStatusCard
                    key={item?.id}
                    {...item}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {quickStats?.map((card, index) => {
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
    </TitleWithDescription>
  );
};

export default ProcessPage;

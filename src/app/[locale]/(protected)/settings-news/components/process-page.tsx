/* eslint-disable react-refresh/only-export-components */
'use client';
import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import type { Tag } from '@/generated/graphql';

import BadgeUrgent from '@/components/core-ui/badge-urgent';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalLabel from '@/components/modal/label/modal-label';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent } from '@/components/shadcn-ui/card';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import StatisticsCard from '@/components/tasks/statistics-card';
import { scopeOptions, typeOptions } from '@/configs/options/label';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useDeleteTagMutation,
  useFindManyTagsQuery,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { IconBolt, IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import { useCallback } from 'react';

export const labelStats: StatisticsCardProps[] = [
  {
    title: 'Tổng số nhãn',
    value: 4,
    color: 'blue',
    icon: 'IconTags', // hoặc <IconZap size={20} />
  },
  {
    title: 'Nhãn toàn cục',
    value: 3,
    color: 'green',
    icon: 'IconWorld',
  },
  {
    title: 'Tự động gán',
    value: 2,
    color: 'purple',
    icon: 'IconBolt',
  },
  {
    title: 'Nhãn mặc định',
    value: 1,
    color: 'orange',
    icon: 'IconStar',
  },
];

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
  {
    id: 1,
    name: 'Tiếp nhận',
    color: 'blue',
    description: 'Lead mới được tiếp nhận từ các kênh',
    subText: 'Tự chuyển sau 1 ngày',
    order: 1,
  },
  {
    id: 2,
    name: 'Tư vấn',
    color: 'orange',
    description: 'Tư vấn chi tiết cho khách hàng',
    order: 2,
  },
  {
    id: 3,
    name: 'Báo giá',
    color: 'purple',
    description: 'Gửi báo giá cho khách hàng',
    order: 3,
  },
  {
    id: 4,
    name: 'Chốt Deal',
    color: 'green',
    description: 'Chốt deal thành công',
    order: 4,
  },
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
const StageCard = ({
  name,
  color,
  description,
  subText,
  order,
  onEdit,
  onDelete,
}: any) => (
  <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow border">
    <div className="flex items-center gap-3">
      <span className={`w-3 h-3 rounded-full bg-${color}-500`} />
      <div>
        <div className="font-semibold">{name}</div>
        {description && (
          <div className="text-xs text-muted-foreground">{description}</div>
        )}
        {subText && <div className="text-xs text-blue-500">{subText}</div>}
      </div>
    </div>
    <div className="flex items-center gap-2">
      <span className="bg-gray-100 px-2 py-1 rounded text-xs">{order}</span>
      <button type="button" onClick={onEdit}>
        {/* icon edit */}
      </button>
      <button type="button" onClick={onDelete}>
        {/* icon delete */}
      </button>
    </div>
  </div>
);

// OrderStatusCard.tsx
const OrderStatusCard = ({
  name,
  color,
  description,
  badges,
  icons,
  onEdit,
  onDelete,
}: any) => (
  <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow border">
    <div className="flex items-center gap-3">
      <span className={`w-3 h-3 rounded-full bg-${color}-500`} />
      <div>
        <div className="font-semibold">{name}</div>
        {description && (
          <div className="text-xs text-muted-foreground">{description}</div>
        )}
        <div className="flex gap-2 mt-1">
          {badges?.map((b: any, i: number) => {
            const key = `${i}`;
            return (
              <span
                key={key}
                className={`px-2 py-1 rounded text-xs bg-${b.color}-100 text-${b.color}-700`}
              >
                {b.label}
              </span>
            );
          })}
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      {icons}
      <button type="button" onClick={onEdit}>
        {/* icon edit */}
      </button>
      <button type="button" onClick={onDelete}>
        {/* icon delete */}
      </button>
    </div>
  </div>
);

const ProcessPage = () => {
  const { isOpen, handleForm, onClose, values } = useInitModal<Tag | undefined>(
    undefined,
  );
  const { showConfirmModal } = useConfirmModal();
  const { data: dataTags, refetch } = useFindManyTagsQuery();
  const [deleteTag] = useDeleteTagMutation();
  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit(stop) {
          deleteTag({
            variables: {
              deleteTagId: id,
            },
            onCompleted: () => {
              stop();
              refetch();
            },
          });
        },
      });
    },
    [showConfirmModal, deleteTag, refetch],
  );

  return (
    <TitleWithDescription
      title="Quản lý quy trình & nhãn"
      description="Tùy chỉnh giai đoạn bán hàng, trạng thái đơn hàng và nhãn tự động"
      classNameTitle="text-xl"
      className="space-y-5"
    >
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 space-y-4">
            <TitleWithDescription
              title="Giai đoạn bán hàng"
              description="Tùy chỉnh quy trình chuyển đổi lead"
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
                    onDelete={() => { }}
                    onEdit={() => { }}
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
                return <OrderStatusCard key={item?.id} {...item} />;
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-5">
        <TitleWithDescription
          title="Quản lý nhãn & quy tắc tự động"
          description="Tạo nhãn và thiết lập quy tắc phân bổ tự động"
          className="flex items-center justify-between gap-5"
          classNameTitle="text-xl"
        >
          <div className="flex items-center gap-5">
            <Button onClick={() => handleForm(undefined)}>
              <IconPlus size={16} />
              Tạo nhãn mới
            </Button>
          </div>
        </TitleWithDescription>

        <div className="grid grid-cols-4 gap-4">
          {labelStats.map((stat, idx) => {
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

        <Card className="p-6 space-y-5">
          <TitleWithDescription
            title="Danh sách nhãn"
            description="Quản lý tất cả nhãn trong hệ thống"
            classNameTitle="text-base"
          />

          <ScrollArea className="[&>div]:max-h-96">
            <div className="flex flex-col gap-4">
              {(dataTags?.tags?.edges ?? [])?.map(({ node: tag }, index) => {
                const key = `${index}`;
                const currentScroce = scopeOptions?.find((scope) => {
                  return scope?.value === (tag as any)?.scope;
                });
                const currentType = typeOptions?.find((type) => {
                  return type?.value === (tag as any)?.type;
                });
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className="w-4 h-4 rounded border shadow-sm"
                        style={{ backgroundColor: tag?.color ?? '' }}
                      >
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium">{tag?.name ?? ''}</h4>

                          {tag?.isDefault && (
                            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground text-xs">
                              <IconBolt size={16} />
                              Mặc định
                            </div>
                          )}

                          {tag?.autoAssign && (
                            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground text-xs">
                              <IconBolt size={16} />
                              Tự động
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 mt-1">
                          {currentType && (
                            <BadgeUrgent
                              variant="solid"
                              color={(currentType as any)?.color as any}
                              disableHover
                            >
                              {currentType?.label}
                            </BadgeUrgent>
                          )}

                          {currentScroce && (
                            <BadgeUrgent
                              variant="solid"
                              color={(currentType as any)?.color as any}
                              disableHover
                            >
                              {currentScroce?.label}
                            </BadgeUrgent>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        onClick={() => handleForm(tag ?? undefined)}
                      >
                        <IconEdit size={20} />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => handleDelete(tag?.id)}
                      >
                        <IconTrash size={20} />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </Card>

        <Card className="p-6 space-y-5">
          <TitleWithDescription
            title="Quy tắc tự động gán nhãn"
            description="Cấu hình quy tắc tự động gán nhãn dựa trên điều kiện"
            classNameTitle="text-base"
          />

          <div className="flex flex-col gap-4">
            {Array.from({ length: 2 })
              ?.fill('')
              ?.map((_, index) => {
                const key = `${index}`;
                return (
                  <div key={key} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: 'rgb(245, 158, 11)' }}
                        >
                        </div>
                        <h4 className="font-medium">VIP</h4>
                        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-primary/80 bg-green-100 text-green-800">
                          Khách hàng
                        </div>
                      </div>
                      <Button variant="outline">
                        <IconEdit size={20} />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span className="font-medium">revenue</span>
                        <span>&gt;</span>
                        <span className="font-medium">100000000</span>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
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

      <ModalLabel
        open={isOpen}
        onClose={onClose}
        tag={values}
        reload={refetch}
      />
    </TitleWithDescription>
  );
};

export default ProcessPage;

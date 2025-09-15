'use client';

import type { Lead, Task } from '@/generated/graphql';
import IconWapper from '@/components/design/icon-wapper';
import TextWithIcon from '@/components/design/text-with-icon';
import TitleWithDescription from '@/components/design/title-with-description';
import OrderCreationModal from '@/components/order-management/order-creation-modal';
import { Button } from '@/components/shadcn-ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { cn } from '@/utils/cn';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const ModalLead = dynamic(
  () => import('@/components/modal/sales-activities/modal-lead'),
);
const ModalWorkManagement = dynamic(
  () => import('@/components/modal/work-management/modal-work-management'),
);

const ButtonAddNew = () => {
  const {
    handleForm: handleLead,
    isOpen: isOpenLead,
    onClose: onCloseLead,
  } = useInitModal<Lead | undefined>(undefined);
  const {
    handleForm: handleTask,
    isOpen: isOpenTask,
    onClose: onCloseTask,
  } = useInitModal<Task | undefined>(undefined);
  const { isOpen: isOpenOrder, onOpenChange: onOpenChangeOrder }
    = useDisclosure(undefined);

  const QuickActions = useMemo(() => {
    return [
      {
        title: 'Lead mới',
        color: 'blue',
        description: 'Khách hàng tiềm năng',
        icon: 'IconUser',
        className: 'hover:border-blue-300 data-[highlighted]:bg-blue-50',
        onClick: handleLead,
      },

      {
        title: 'Đơn hàng',
        color: 'green',
        description: 'Đơn bán mới',
        icon: 'IconPlus',
        className: 'hover:border-green-300 data-[highlighted]:bg-green-50',
        onClick: () => onOpenChangeOrder(true),
      },
    ];
  }, [handleLead, onOpenChangeOrder]);
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 hover:from-blue-700 transition-all duration-300 text-base"
            size="lg"
          >
            ✨ Tạo mới
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-96">
          <TitleWithDescription
            classNameTitle="text-lg"
            title="🚀 Tạo mới"
            description="Chọn loại dữ liệu bạn muốn tạo"
            classNameHeader="p-4"
          >
            <ScrollArea className="[&>div]:max-h-[60dvh] pt-0 pb-2">
              <DropdownMenuGroup className="px-4">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                    🔥 Thao tác nhanh
                  </DropdownMenuLabel>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {QuickActions?.map((quick) => {
                      return (
                        <DropdownMenuItem
                          key={quick?.title}
                          className={cn(
                            'cursor-pointer p-3 rounded-lg border border-gray-200 transition-all',
                            quick?.className,
                          )}
                          onClick={() => {
                            quick?.onClick?.(undefined);
                          }}
                        >
                          <div className="flex flex-col items-center text-center w-full">
                            <IconWapper
                              icon={quick?.icon as any}
                              color={quick?.color as any}
                              rounded="full"
                              iconProps={{ size: 16 }}
                              className="mb-2"
                            />
                            <div className="font-medium text-sm">
                              {quick?.title}
                            </div>
                            <div className="text-xs text-gray-500">
                              {quick?.description}
                            </div>
                          </div>
                        </DropdownMenuItem>
                      );
                    })}
                  </div>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="my-3" />

                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs font-medium text-green-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                    👥 Chăm sóc khách hàng
                  </DropdownMenuLabel>
                  <DropdownMenuItem className="cursor-pointer flex items-center p-2 rounded-md">
                    <TextWithIcon
                      icon="IconUser"
                      color="green"
                      title="🏢 Khách hàng doanh nghiệp"
                      description="Thêm khách hàng B2B"
                      classNameTitle="text-sm"
                    />
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer flex items-center p-2 rounded-md">
                    <TextWithIcon
                      icon="IconUser"
                      color="blue"
                      title="👤 Khách hàng cá nhân"
                      description="Thêm khách hàng B2C"
                      classNameTitle="text-sm"
                    />
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="my-3" />

                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                    📋 Công việc & Dự án
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    className="cursor-pointer flex items-center p-2 rounded-md"
                    onClick={() => handleTask(undefined)}
                  >
                    <TextWithIcon
                      icon="IconPlus"
                      color="orange"
                      title="✅ Task/Nhiệm vụ"
                      description="Tạo công việc cần làm"
                      classNameTitle="text-sm"
                    />
                  </DropdownMenuItem>

                  <DropdownMenuItem className="cursor-pointer flex items-center p-2 rounded-md">
                    <TextWithIcon
                      icon="IconPlus"
                      color="purple"
                      title="📅 Cuộc hẹn"
                      description="Lên lịch gặp khách hàng"
                      classNameTitle="text-sm"
                    />
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuGroup>
            </ScrollArea>
          </TitleWithDescription>
        </DropdownMenuContent>
      </DropdownMenu>

      <ModalLead open={isOpenLead} onClose={onCloseLead} />

      <ModalWorkManagement open={isOpenTask} onClose={onCloseTask} />

      <OrderCreationModal open={isOpenOrder} onOpenChange={onOpenChangeOrder} />
    </>
  );
};

export default ButtonAddNew;

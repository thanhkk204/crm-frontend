// Modal chi tiết task: Demo sản phẩm cho DEF Technology
'use client';

import type { Task } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import EmtyCard from '@/components/core-ui/emty-card';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import WapperField from '@/components/custom-fields/wapper-field';
import TextTitle from '@/components/design/text-title';
import { Button } from '@/components/shadcn-ui/button';
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { Progress } from '@/components/shadcn-ui/progress';
import { TabItem, Tabs } from '@/components/ui/tabs';
import { optionsTaskPriority, optionsTaskStatus } from '@/configs/options/task';
import { formatDate, isBeforeDate } from '@/utils/date/date';
import { joinFullName } from '@/utils/functions';
import { useMemo, useState } from 'react';

type ModalTaskDEFProps = {
  workData?: Task;
} & IModalDefaultProps;

const TAB_TECH = {
  overview: 'overview',
  progress: 'progress',
  remind: 'remind',
  history: 'history',
};

const ARRAY_TAG_DEF = [
  {
    label: 'Tổng quan',
    value: TAB_TECH.overview,
  },
  {
    label: 'Tiến độ',
    value: TAB_TECH.progress,
  },
  {
    label: 'Nhắc nhở',
    value: TAB_TECH.remind,
  },
  {
    label: 'Lịch sử',
    value: TAB_TECH.history,
  },
];

const ModalTaskDEFTechnology = ({ open, onClose, workData }: ModalTaskDEFProps) => {
  const [tab, setTab] = useState(TAB_TECH.overview);
  const [progress] = useState(0);
  const isDue = useMemo(() => workData?.dueAt ? isBeforeDate(workData?.dueAt, new Date()) : false, [workData]);
  const currentStatus = useMemo(() => optionsTaskStatus?.find(item => item?.value === workData?.status), [workData]);
  const currentPriority = useMemo(() => optionsTaskPriority?.find(item => item?.value === workData?.priority), [workData]);
  const roleName = workData?.assignee?.roles?.[0]?.label;

  const tags = ['Demo', 'Tech', 'Hot'];
  const task = {
    title: 'Demo sản phẩm cho DEF Technology',
    description: 'Thực hiện demo tính năng quản lý dự án và báo cáo',
    status: 'Chưa làm',
    overdue: true,
    deadline: '15:00:00 3/7/2025',
    priority: 'Cao',
    assignee: 'Phạm Thị Dung',
    assigneeRole: 'Sales',
    related: 'Công ty DEF Technology',
    relatedType: 'Lead',
    phone: '0987654324',
    tags: ['Demo', 'Tech', 'Hot'],
    createdAt: '10:15:00 1/7/2025',
    note: 'Khách yêu cầu demo chi tiết về API integration',
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent size="4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">{workData?.title}</DialogTitle>
        </DialogHeader>

        {/* Tabs giả lập */}
        <Tabs className="px-4 mt-4">
          {ARRAY_TAG_DEF?.map((item) => {
            const value = item?.value;
            const isActive = value === tab;
            return (
              <TabItem
                key={value}
                active={isActive}
                onClick={() => setTab(value)}
              >
                {item?.label}
              </TabItem>
            );
          })}
        </Tabs>
        <DialogBody>
          {tab === TAB_TECH.overview && (
            <div>
              <div className="flex items-center gap-3 mb-2">
                <BadgeUrgent
                  color={currentStatus?.color as any}
                  disableHover
                >
                  {currentStatus?.label}
                </BadgeUrgent>

                {isDue && <BadgeUrgent variant="solid" className="w-fit">Quá hạn</BadgeUrgent>}

                <Button
                  variant="default"
                  size="sm"
                  className="ml-auto"
                >
                  Bắt đầu
                </Button>
              </div>
              <div className="mb-4">
                <Progress value={progress} className="h-2" />
                <span className="text-xs text-gray-500">
                  {progress}
                  %
                </span>
              </div>
              {/* Info grid */}
              <div className="grid grid-cols-2 gap-6 mb-4">
                <div className="space-y-6">
                  <WapperField label="Tiêu đề">
                    <div className="text-sm font-semibold">{workData?.title}</div>
                  </WapperField>

                  <WapperField label="Mô tả">
                    <div className="text-sm text-gray-500">{workData?.bodyV2?.markdown || '-'}</div>
                  </WapperField>

                  <WapperField label="Thời hạn">
                    <div className="flex items-center gap-3">
                      <div className="text-sm text-gray-500">{workData?.dueAt ? formatDate(workData?.dueAt, 'dd/MM/yyyy HH:mm:ss') : '-'}</div>
                      {isDue && <BadgeUrgent variant="solid" className="w-fit">Quá hạn</BadgeUrgent>}
                    </div>
                  </WapperField>

                  <WapperField label="Ưu tiên">
                    <BadgeUrgent
                      color={currentPriority?.color as any}
                      className="w-fit"
                    >
                      {currentPriority?.label}
                    </BadgeUrgent>
                  </WapperField>
                </div>
                <div className="space-y-6">
                  <WapperField label="Người phụ trách">
                    <div className="text-sm font-semibold">
                      {workData?.assignee ? joinFullName(workData?.assignee) : '-'}
                      {roleName && (
                        <span className="text-xs text-gray-400">
                          (
                          {roleName}
                          )
                        </span>
                      )}
                    </div>
                  </WapperField>

                  <WapperField label="Liên quan">
                    <div className="text-sm font-semibold space-y-1">
                      <div>
                        {task.related}
                        {' '}
                        <span className="text-xs text-gray-400">
                          (
                          {task.relatedType}
                          )
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 block">{task.phone}</span>
                    </div>
                  </WapperField>

                  <WapperField label="Nhãn">
                    <div className="flex gap-2">
                      {tags.map(tag => (
                        <BadgeUrgent
                          key={tag}
                          variant="outline"
                          color="blue"
                          disableHover
                        >
                          {tag}
                        </BadgeUrgent>
                      ))}
                    </div>
                  </WapperField>

                  <WapperField label="Tạo lúc">
                    <div className="text-sm text-gray-500">
                      {workData?.createdAt ? formatDate(workData?.createdAt, 'dd/MM/yyyy HH:mm:ss') : '-'}
                    </div>
                  </WapperField>
                </div>

                <WapperField label="Ghi chú nội bộ" classWapper="col-span-2">
                  <div className="bg-yellow-50 border border-yellow-200 rounded px-3 py-2 text-sm text-yellow-800">{workData?.note || 'Chưa có ghi chú nào'}</div>
                </WapperField>
              </div>
            </div>
          )}
          {tab === TAB_TECH.progress && (
            <div className="space-y-3">
              <TextTitle className="text-base">Ghi chú tiến độ</TextTitle>
              <EmtyCard
                title="Chưa có ghi chú tiến độ nào"
                description=""
                classNameTitle="text-sm"
              />
            </div>
          )}
          {tab === TAB_TECH.remind && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-5">
                <TextTitle className="text-base">Nhắc nhở</TextTitle>
                <Button size="sm">Thêm nhắc nhở</Button>
              </div>
              <EmtyCard
                title="Chưa có nhắc nhở nào"
                description=""
                classNameTitle="text-sm"
              />
            </div>
          )}
          {tab === TAB_TECH.history && (
            <div className="space-y-3">
              <TextTitle className="text-base">Lịch sử thay đổi</TextTitle>
              <EmtyCard
                title="Chưa có lịch sử thay đổi"
                description=""
                classNameTitle="text-sm"
              />
            </div>
          )}
        </DialogBody>

        {
          tab === TAB_TECH.overview && (
            <DialogFooter className="flex items-center gap-2">
              <InputField type="number" min={0} max={100} placeholder="Tiến độ (%)" className="w-40" />
              <InputField placeholder="Ghi chú tiến độ (tùy chọn)" classWapper="flex-1" />
              <Button variant="default" size="sm">Cập nhật</Button>
            </DialogFooter>
          )
        }
      </DialogContent>
    </Dialog>
  );
};

export default ModalTaskDEFTechnology;

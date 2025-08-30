'use client';
import type { Lead } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import ButtonCustom from '@/components/core-ui/button-custom';
import TextWithIcon from '@/components/design/text-with-icon';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Textarea } from '@/components/shadcn-ui/textarea';
import {
  optionSourceLead,
  optionsStatusLead,
  optionsTagsLead,
} from '@/configs/options/lead';
import { formatDate } from '@/utils/date/date';
import { joinFullName, numberMoneyVND } from '@/utils/functions';
import { IconUser } from '@tabler/icons-react';
import { useMemo, useState } from 'react';

type ModalLeadDetailProps = {
  lead?: Lead;
  onClose?: () => void;
  onConvert?: () => void;
} & IModalDefaultProps;

const ModalLeadDetail: FC<ModalLeadDetailProps> = ({
  open,
  onClose,
  onConvert,
  lead,
}) => {
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const assignee = lead?.assignee ? joinFullName(lead?.assignee) : '-';
  const productName = useMemo(
    () =>
      (lead?.productLeads?.edges ?? [])
        ?.map(node => node?.node?.product?.name ?? '')
        ?.join(', '),
    [lead],
  );
  const scoureName = useMemo(
    () =>
      optionSourceLead?.find(
        source => (lead?.source as any) === source?.value,
      )?.label ?? '-',
    [lead],
  );
  const tagsName = useMemo(
    () =>
      (lead?.tags ?? [])
        ?.map(
          tag =>
            optionsTagsLead?.find(item => item?.value === tag)?.label ?? '-',
        )
        ?.join(', '),
    [lead],
  );
  const currentStatus = useMemo(
    () => optionsStatusLead?.find(item => item?.value === lead?.status),
    [lead],
  );

  const handleClose = () => {
    onClose?.();
    setIsAddingNote(false);
    setNewNote('');
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      // Add note logic here
      setNewNote('');
      setIsAddingNote(false);
    }
  };

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-3">
            <DialogTitle className="text-xl font-semibold">
              Chi tiết Lead -
              {' '}
              {lead?.name}
            </DialogTitle>
            <BadgeUrgent
              variant="solid"
              disableHover
              color={currentStatus?.variant as any}
            >
              {currentStatus?.label}
            </BadgeUrgent>
          </div>
        </DialogHeader>

        <DialogBody className="overflow-y-auto">
          <div className="grid grid-cols-2 gap-8">
            {/* Left Column - Contact Information */}
            <div className="space-y-6">
              <TitleWithDescription
                classNameTitle="text-base"
                title="Thông tin liên hệ"
                className="space-y-5"
              >
                <div className="space-y-3">
                  <TextWithIcon
                    color="gray"
                    icon="IconUser"
                    title={lead?.name ?? ''}
                    description={lead?.company ?? 'Không có công ty'}
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconPhone"
                    title={lead?.phone ?? ''}
                    description="Số điện thoại"
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconMail"
                    title={lead?.email ?? ''}
                    description="Email"
                  />
                </div>
              </TitleWithDescription>

              <TitleWithDescription
                classNameTitle="text-base"
                title="Thông tin thời gian & Chăm sóc"
                className="space-y-5"
              >
                <div className="space-y-3">
                  <TextWithIcon
                    color="gray"
                    icon="IconCalendar"
                    title={lead?.createdAt ? formatDate(lead?.createdAt) : '-'}
                    description="Ngày tạo"
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconPhone"
                    title={
                      lead?.lastContactedAt
                        ? formatDate(lead?.lastContactedAt)
                        : '-'
                    }
                    description="Lần liên hệ cuối"
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconTag"
                    title="0 lần"
                    description="Số lần chăm sóc"
                  />
                </div>
              </TitleWithDescription>
            </div>

            {/* Right Column - Sales Information */}
            <div className="space-y-6">
              <TitleWithDescription
                classNameTitle="text-base"
                title="Thông tin bán hàng"
                className="space-y-5"
              >
                <div className="space-y-3">
                  <TextWithIcon
                    color="gray"
                    icon="IconMoneybag"
                    title={numberMoneyVND(lead?.expectedValue ?? 0)}
                    description="Giá trị dự kiến"
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconBuilding"
                    title={productName || '-'}
                    description="Sản phẩm quan tâm"
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconUser"
                    title={assignee || '-'}
                    description="Người phụ trách"
                  />
                </div>
              </TitleWithDescription>

              <TitleWithDescription
                classNameTitle="text-base"
                title="Tags & Nguồn"
                className="space-y-5"
              >
                <div className="space-y-3">
                  <TextWithIcon
                    color="gray"
                    icon="IconTags"
                    title={tagsName ?? '-'}
                    description="Tags"
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconSquare"
                    title={scoureName ?? '-'}
                    description="Nguồn"
                  />

                  <TextWithIcon
                    color="gray"
                    icon="IconUser"
                    title={lead?.province?.name ?? '-'}
                    description="Khu vực"
                  />
                </div>
              </TitleWithDescription>
            </div>
          </div>

          {/* Notes Section */}
          <div className="mt-8 border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Ghi chú & Nội dung</h3>
            </div>

            <div className="space-y-3">
              {lead?.notes ?? '-'}

              {isAddingNote && (
                <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                  <Textarea
                    placeholder="Nhập ghi chú nhanh về cuộc liên hệ, tình trạng khách hàng..."
                    value={newNote}
                    onChange={e => setNewNote(e.target.value)}
                    className="mb-3"
                    rows={3}
                  />
                  <div className="flex justify-end space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsAddingNote(false)}
                    >
                      Hủy
                    </Button>
                    <Button size="sm" onClick={handleAddNote}>
                      Lưu
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Chưa có ghi chú nhanh nào
                  </p>
                  <p className="text-xs text-gray-500">
                    Nhấn "Thêm ghi chú" để bắt đầu theo dõi cuộc liên hệ
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Next Actions */}
          <div className="mt-6 border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Hành động tiếp theo</h3>
            <div className="space-y-3">
              {/* {lead?.nextActions?.map(action => (
                <div key={action.id} className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium">{action.title}</p>
                  <p className="text-sm text-gray-600">
                    Dự kiến:
                    {action.dueDate}
                  </p>
                </div>
              ))} */}
            </div>
          </div>
        </DialogBody>

        <DialogFooter className="flex justify-end gap-3">
          <Button variant="outline" onClick={handleClose}>
            Đóng
          </Button>
          <ButtonCustom onClick={onConvert} color="green">
            <IconUser size={16} className="mr-2" />
            Chuyển đổi
          </ButtonCustom>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalLeadDetail;

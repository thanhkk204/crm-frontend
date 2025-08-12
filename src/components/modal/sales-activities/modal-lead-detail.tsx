'use client';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { Textarea } from '@/components/shadcn-ui/textarea';
import { IconBuilding, IconCalendar, IconClock, IconMail, IconMoneybag, IconPhone, IconPlus, IconTag, IconUser } from '@tabler/icons-react';
import { useState } from 'react';

type LeadDetailData = {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  value: string;
  product: string;
  assignee: string;
  createdDate: string;
  lastContact: string;
  contactCount: number;
  tags: string[];
  source: string;
  area: string;
  notes: string[];
  nextActions: Array<{
    id: string;
    title: string;
    dueDate: string;
  }>;
};

type ModalLeadDetailProps = {
  leadData?: LeadDetailData;
  onClose?: () => void;
  onConvert?: () => void;
} & IModalDefaultProps;

const ModalLeadDetail: FC<ModalLeadDetailProps> = ({
  open,
  onClose,
  onConvert,
  // eslint-disable-next-line react/no-unstable-default-props
  leadData = {
    id: '1',
    name: 'Hoàng Thị D',
    company: 'JKL Services',
    phone: '0934567890',
    email: 'hoangthid@email.com',
    value: '30.0M VND',
    product: 'Customer Service',
    assignee: 'Trần Văn Support',
    createdDate: '09:00:00 18/1/2024',
    lastContact: '09:30:00 18/1/2024',
    contactCount: 0,
    tags: ['warm', 'sme'],
    source: 'zalo',
    area: 'can_tho',
    notes: [
      'Cải thiện chất lượng dịch vụ khách hàng',
      'Đã liên hệ lần đầu, cần follow up',
    ],
    nextActions: [
      {
        id: '1',
        title: 'Gọi lại cho khách hàng',
        dueDate: '15:00:00 20/1/2024',
      },
    ],
  },
}) => {
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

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
              {leadData.name}
            </DialogTitle>
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
              Đã liên hệ
            </Badge>
          </div>
        </DialogHeader>

        <DialogBody className="overflow-y-auto">
          <div className="grid grid-cols-2 gap-8">
            {/* Left Column - Contact Information */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Thông tin liên hệ</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <IconUser size={20} className="text-gray-500" />
                    <div>
                      <p className="font-medium">{leadData.name}</p>
                      <p className="text-sm text-gray-600">{leadData.company}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <IconPhone size={20} className="text-gray-500" />
                    <div>
                      <p className="font-medium">{leadData.phone}</p>
                      <p className="text-sm text-gray-600">Số điện thoại</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <IconMail size={20} className="text-gray-500" />
                    <div>
                      <p className="font-medium">{leadData.email}</p>
                      <p className="text-sm text-gray-600">Email</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Time Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Thông tin thời gian & Chăm sóc</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <IconCalendar size={20} className="text-gray-500" />
                    <div>
                      <p className="font-medium">{leadData.createdDate}</p>
                      <p className="text-sm text-gray-600">Ngày tạo</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <IconClock size={20} className="text-gray-500" />
                    <div>
                      <p className="font-medium">{leadData.lastContact}</p>
                      <p className="text-sm text-gray-600">Lần liên hệ cuối</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <IconTag size={20} className="text-blue-500" />
                    <div>
                      <p className="font-medium">
                        {leadData.contactCount}
                        {' '}
                        lần
                      </p>
                      <p className="text-sm text-gray-600">Số lần chăm sóc</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Sales Information */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Thông tin bán hàng</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <IconMoneybag size={20} className="text-green-500" />
                    <div>
                      <p className="font-semibold text-green-600">{leadData.value}</p>
                      <p className="text-sm text-gray-600">Giá trị dự kiến</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <IconBuilding size={20} className="text-gray-500" />
                    <div>
                      <p className="font-medium">{leadData.product}</p>
                      <p className="text-sm text-gray-600">Sản phẩm quan tâm</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <IconUser size={20} className="text-purple-500" />
                    <div>
                      <p className="font-medium">{leadData.assignee}</p>
                      <p className="text-sm text-gray-600">Người phụ trách</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tags & Source */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Tags & Nguồn</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {leadData.tags.map((tag, index) => {
                        const key = `${index}`;
                        return (
                          <Badge key={key} variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                            {tag}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">
                      Nguồn:
                      <span className="font-medium">{leadData.source}</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">
                      Khu vực:
                      <span className="font-medium">{leadData.area}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="mt-8 border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Ghi chú & Nội dung</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAddingNote(true)}
              >
                <IconPlus size={16} className="mr-2" />
                Thêm ghi chú
              </Button>
            </div>

            <div className="space-y-3">
              {leadData.notes.map((note, index) => {
                const key = `${index}`;
                return (
                  <div key={key} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm">{note}</p>
                  </div>
                );
              })}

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
                    <Button variant="outline" size="sm" onClick={() => setIsAddingNote(false)}>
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
              {leadData.nextActions.map(action => (
                <div key={action.id} className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium">{action.title}</p>
                  <p className="text-sm text-gray-600">
                    Dự kiến:
                    {action.dueDate}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </DialogBody>

        <DialogFooter className="flex justify-end gap-3">
          <Button variant="outline" onClick={handleClose}>
            Đóng
          </Button>
          <Button
            onClick={onConvert}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <IconUser size={16} className="mr-2" />
            Chuyển đổi
          </Button>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalLeadDetail;

import type { IModalDefaultProps } from '@/types/default';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Phone,
  PlayCircle,
  Tag,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Input } from '@/components/shadcn-ui/input';
import { Progress } from '@/components/shadcn-ui/progress';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import { Textarea } from '@/components/shadcn-ui/textarea';

type ModalTaskDetailProps = {} & IModalDefaultProps;

export default function ModalTaskDetail({
  open,
  onClose,
}: ModalTaskDetailProps) {
  const [progress, setProgress] = useState(1);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            Gọi lead Công ty ABC
          </DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList>
              <TabsTrigger value="overview">Tổng quan</TabsTrigger>
              <TabsTrigger value="progress">Tiến độ</TabsTrigger>
              <TabsTrigger value="reminder">Nhắc nhở</TabsTrigger>
              <TabsTrigger value="history">Lịch sử</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-5">
              {/* Trạng thái & tiến độ */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="bg-blue-100 rounded-full p-1">
                    <PlayCircle className="w-5 h-5 text-blue-500" />
                  </span>
                  <Badge
                    variant="outline"
                    className="text-blue-700 border-blue-200 bg-blue-50"
                  >
                    Đang làm
                  </Badge>
                  <Badge
                    variant="destructive"
                    className="ml-2 bg-red-100 text-red-600 border-none"
                  >
                    Quá hạn
                  </Badge>
                  <span className="bg-green-100 rounded-full p-1 ml-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </span>
                  <span className="text-green-700 font-medium">Hoàn tất</span>
                </div>
                <div className="flex items-center gap-2 min-w-[120px]">
                  <span className="text-xs text-gray-500">Tiến độ</span>
                  <Progress value={progress} className="w-32 bg-gray-100" />
                  <span className="text-xs text-gray-500">
                    {progress}
                    %
                  </span>
                </div>
              </div>
              {/* Thông tin chi tiết */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-500">Tiêu đề</div>
                    <div className="font-semibold text-lg">
                      Gọi lead Công ty ABC
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Mô tả</div>
                    <div>Liên hệ tư vấn gói phần mềm quản lý nhân sự</div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Calendar className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-red-600 font-medium">
                      10:00:00 15/7/2025
                    </span>
                    <Badge
                      variant="destructive"
                      className="ml-2 bg-red-100 text-red-600 border-none"
                    >
                      Quá hạn
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Tag className="w-4 h-4 text-pink-500" />
                    <Badge
                      variant="outline"
                      className="text-pink-600 border-pink-200 bg-pink-50"
                    >
                      Cao
                    </Badge>
                    <span className="text-xs text-gray-500 ml-2">Ưu tiên</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-gray-500">Người phụ trách</div>
                    <div className="flex items-center gap-2 font-medium">
                      <User className="w-4 h-4 text-gray-500" />
                      Nguyễn Văn An
                      {' '}
                      <span className="text-xs text-gray-500">(Sales)</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Liên quan</div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-500" />
                      Công ty ABC
                      {' '}
                      <span className="text-xs text-gray-500">(Lead)</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Phone className="w-4 h-4 text-gray-500" />
                      0987654321
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Nhãn</div>
                    <Badge variant="secondary" className="mr-2">
                      Khẩn cấp
                    </Badge>
                    <Badge variant="secondary">VIP</Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Tạo lúc</div>
                    <div>09:00:00 1/7/2025</div>
                  </div>
                </div>
              </div>
              {/* Ghi chú nội bộ */}
              <div className="mt-6">
                <div className="text-xs text-gray-500 mb-1">Ghi chú nội bộ</div>
                <Textarea
                  className="bg-yellow-50 border-yellow-200"
                  value="Khách quan tâm đến tính năng chấm công tự động"
                  readOnly
                />
              </div>
              {/* Cập nhật tiến độ */}
              <div className="flex flex-col md:flex-row md:items-center gap-2 mt-6 border-t pt-4">
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={e => setProgress(Number(e.target.value))}
                  className="w-32"
                  placeholder="Tiến độ (%)"
                />
                <Input
                  className="flex-1"
                  placeholder="Ghi chú tiến độ (tùy chọn)"
                />
              </div>
            </TabsContent>
          </Tabs>
        </DialogBody>

        <DialogFooter className="flex items-center justify-end">
          <Button>Cập nhật</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

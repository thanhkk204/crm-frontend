'use client';
import type { FC } from 'react';
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { HotLead } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { AlertTriangle, MessageSquare, Phone } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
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
import { useGetHotLeadsQuery } from '@/generated/graphql';
import { cn } from '@/utils/cn';
import { joinFullName } from '@/utils/functions';

type ModalPriorityLeadsProps = {
  leads?: HotLead[];
} & IModalDefaultProps;

const getSourceColor = (source?: string | null) => {
  switch (source) {
    case 'FACEBOOK':
    case 'Facebook':
      return 'bg-blue-100 text-blue-800';
    case 'WEBSITE':
    case 'Website':
      return 'bg-green-100 text-green-800';
    case 'ZALO':
    case 'Zalo':
      return 'bg-purple-100 text-purple-800';
    case 'GOOGLE_ADS':
    case 'Google Ads':
      return 'bg-orange-100 text-orange-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority?: string) => {
  switch (priority) {
    case 'HIGH':
    case 'Cao':
      return 'bg-red-100 text-red-800';
    case 'MEDIUM':
    case 'Trung bình':
      return 'bg-yellow-100 text-yellow-800';
    case 'LOW':
    case 'Thấp':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60),
  );

  if (diffInHours < 1) {
    return 'Vừa xong';
  } else if (diffInHours < 24) {
    return `${diffInHours}h trước`;
  } else {
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} ngày trước`;
  }
};

const formatPriority = (priority?: string) => {
  switch (priority) {
    case 'HIGH':
      return 'Cao';
    case 'MEDIUM':
      return 'Trung bình';
    case 'LOW':
      return 'Thấp';
    default:
      return 'Không xác định';
  }
};

const ModalPriorityLeads: FC<ModalPriorityLeadsProps> = ({ open, onClose }) => {
  const { data, loading } = useGetHotLeadsQuery({ skip: !open });
  const totalLeads = data?.getHotLeads?.length ?? 0;

  const handleExportExcel = () => {
    // Implement export functionality
  };

  const handleBulkDelete = () => {
    // Implement bulk delete functionality
  };

  // Columns configuration for ReactTableGridCustom
  const columns: TColumnsTable<HotLead> = useMemo(() => {
    return [
      {
        name: 'Lead',
        key: 'name',
        renderCell: ({ row: { firstName, lastName, phone, email } }) => (
          <div>
            <div className="font-medium text-gray-900">
              {joinFullName({ name: { firstName, lastName } })}
            </div>
            <div className="text-sm text-gray-500">{phone}</div>
            <div className="text-xs text-gray-400">{email}</div>
          </div>
        ),
      },
      {
        name: 'Nguồn',
        key: 'source',
        renderCell: ({ row: { source } }) => (
          <Badge className={getSourceColor(source)}>{source}</Badge>
        ),
      },
      {
        name: 'Thời gian nhận',
        key: 'createdAt',
        renderCell: ({ row: { createdAt } }) => (
          <span className="text-sm font-medium text-orange-600">
            {formatTimeAgo(createdAt)}
          </span>
        ),
      },
      {
        name: 'Độ ưu tiên',
        key: 'priority',
        renderCell: ({ row: { priority } }) => (
          <Badge className={getPriorityColor(priority)}>
            {formatPriority(priority)}
          </Badge>
        ),
      },
      {
        name: 'Điểm chất lượng',
        key: 'leadScore',
        renderCell: ({ row: { leadScore } }) => (
          <span className="text-sm font-medium text-green-600">
            {leadScore ?? 0}
            {' '}
            / 100
          </span>
        ),
      },
      {
        name: 'Hành động',
        key: 'actions',
        renderCell: ({ row }) => {
          const phone = row?.phone;
          return (
            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-green-600 hover:bg-green-700 text-white"
                disabled={!phone}
                asChild
              >
                <Link
                  href={`tel:${phone}`}
                  className={cn(!phone && 'pointer-events-none')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="h-3 w-3 mr-1" />
                  Gọi ngay
                </Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={!phone}
                className="border-blue-300 text-blue-600 hover:bg-blue-50"
                asChild
              >
                <Link
                  href={`sms:${phone}`}
                  className={cn(!phone && 'pointer-events-none')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="h-3 w-3 mr-1" />
                  SMS
                </Link>
              </Button>
            </div>
          );
        },
      },
    ];
  }, []);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DialogTitle className="text-lg font-semibold">
                📋 Danh sách leads cần liên hệ ưu tiên
              </DialogTitle>
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                {totalLeads}
                {' '}
                leads
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <DialogBody className="[&>div>*]:space-y-5">
          {/* Warning Alert */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-800">
                  Cảnh báo thời gian phản hồi
                </h4>
                <p className="text-sm text-yellow-700 mt-1">
                  Các leads này đã quá 2 giờ chưa được liên hệ. Tỷ lệ chuyển đổi
                  sẽ giảm 50% nếu không xử lý ngay.
                </p>
              </div>
            </div>
          </div>

          <ReactTableGridCustom
            data={data?.getHotLeads ?? []}
            columns={columns}
            hiddenPagination
            fetching={loading}
            rowKeyGetter={(row: HotLead) => row.id}
          />
        </DialogBody>

        <DialogFooter className="flex justify-between gap-3">
          <Button variant="outline" onClick={onClose}>
            Đóng
          </Button>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-blue-300 text-blue-600 hover:bg-blue-50"
              onClick={handleExportExcel}
            >
              Xuất Excel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={handleBulkDelete}
            >
              Phân bổ hàng loạt
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalPriorityLeads;

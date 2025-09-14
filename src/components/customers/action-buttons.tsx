'use client';
import { Download, Plus } from 'lucide-react';
import ButtonCustom from '@/components/core-ui/button-custom';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '../shadcn-ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../shadcn-ui/dropdown-menu';

type ActionButtonsProps = {
  onExportExcel?: () => void;
  onExportCSV?: () => void;
  onRemarketingAction?: () => void;
  onAddCustomerAction?: () => void;
  recordCount?: number;
};

export function ActionButtons({
  onExportExcel,
  onExportCSV,
  onAddCustomerAction,
  recordCount,
}: ActionButtonsProps) {
  return (
    <div className="hidden lg:flex items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <ButtonCustom
            variant="solid"
            color="green"
            className="flex items-center"
          >
            <Download className="w-4 h-4 mr-2" />
            Xuất dữ liệu
            <Badge
              variant="secondary"
              className="ml-2 bg-green-100 text-green-700 hover:!bg-green-100"
            >
              {recordCount ?? 0}
            </Badge>
          </ButtonCustom>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={onExportExcel}>
            Xuất Excel
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={onExportCSV}>Xuất CSV</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        onClick={onAddCustomerAction}
        className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200"
      >
        <Plus className="w-4 h-4 mr-2" />
        Thêm khách hàng
      </Button>
    </div>
  );
}

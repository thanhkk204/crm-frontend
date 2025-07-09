'use client';
import { Download, Plus, Target } from 'lucide-react';
import { Badge } from '../shadcn-ui/badge';
import { Button } from '../shadcn-ui/button';

type ActionButtonsProps = {
  onExportAction?: () => void;
  onRemarketingAction?: () => void;
  onAddCustomerAction?: () => void;
};

export function ActionButtons({ onExportAction, onRemarketingAction, onAddCustomerAction }: ActionButtonsProps) {
  return (
    <div className="hidden lg:flex items-center gap-3">
      <Button
        variant="outline"
        onClick={onExportAction}
        className="text-green-600 border-green-200 hover:bg-green-50 transition-all duration-200"
      >
        <Download className="w-4 h-4 mr-2" />
        Xuất dữ liệu
        <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700 hover:!text-green-700">14</Badge>
      </Button>

      <Button
        variant="outline"
        onClick={onRemarketingAction}
        className="text-orange-600 border-orange-200 hover:bg-orange-50 transition-all duration-200"
      >
        <Target className="w-4 h-4 mr-2" />
        Remarketing
        <Badge variant="secondary" className="ml-2 bg-orange-100 text-orange-700">8</Badge>
      </Button>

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

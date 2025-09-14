'use client';

import { History, Plus } from 'lucide-react';
import { Button } from '@/components/shadcn-ui/button';

type CustomerInteractionsTabProps = {
  onAddInteraction?: () => void;
};

export default function CustomerInteractionsTab({
  onAddInteraction,
}: CustomerInteractionsTabProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
        <h5 className="font-medium text-gray-900 flex items-center">
          <History className="w-5 h-5 mr-2 text-blue-600" />
          Lịch sử tương tác
        </h5>
        <Button
          onClick={onAddInteraction}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm tương tác</span>
        </Button>
      </div>

      <div className="text-center py-12 bg-gray-50 border border-gray-200 rounded-lg">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <History className="w-8 h-8 text-gray-400" />
        </div>
        <h6 className="font-medium text-gray-900 mb-2">Chưa có tương tác</h6>
        <p className="text-gray-500 mb-4">
          Chưa có tương tác nào được ghi nhận
        </p>
        <Button
          onClick={onAddInteraction}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 flex items-center space-x-2 mx-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm tương tác đầu tiên</span>
        </Button>
      </div>
    </div>
  );
}

'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import { Button } from '@/components/shadcn-ui/button';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';
import { FileText, Plus } from 'lucide-react';

type CustomerNotesTabProps = {
  onAddNote?: () => void;
  customer: CustomerDisplayData;
};

export default function CustomerNotesTab({ onAddNote, customer }: CustomerNotesTabProps) {
  const { data } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.NoteTarget,
    filter: {
      personId: {
        eq: customer.id,
      },
    },
    recordGqlFields: {
      note: true,
    },
  });

  console.warn('datasadasd', data);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg border border-orange-200">
        <h5 className="font-medium text-gray-900 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-orange-600" />
          Ghi chú khách hàng
        </h5>
        <Button
          onClick={onAddNote}
          className="px-4 py-2 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm ghi chú</span>
        </Button>
      </div>

      <div className="text-center py-12 bg-gray-50 border border-gray-200 rounded-lg">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-gray-400" />
        </div>
        <h6 className="font-medium text-gray-900 mb-2">Chưa có ghi chú</h6>
        <p className="text-gray-500 mb-4">Chưa có ghi chú nào cho khách hàng này</p>
        <Button
          onClick={onAddNote}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 flex items-center space-x-2 mx-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm ghi chú đầu tiên</span>
        </Button>
      </div>
    </div>
  );
}

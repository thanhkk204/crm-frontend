'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';

import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { EMPTY_MUTATION } from '@/hooks/object-record/empty-mutation';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { IconLayoutKanban, IconTable } from '@tabler/icons-react';
import { useState } from 'react';

import { v4 as uuidv4 } from 'uuid';

type CreateViewFormProps = {
  onBack: () => void;
}; // Import EMPTY_MUTATION

const CreateViewForm = ({ onBack }: CreateViewFormProps) => {
  const [viewName, setViewName] = useState('All'); // State cho tên view
  const [viewType, setViewType] = useState('table'); // 'table' or 'kanban'
  const [kanbanFieldId, setKanbanFieldId] = useState(''); // State cho Kanban Field ID
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // State để hiển thị lỗi

  const { handleFindObjItems } = useObjectItemsProvider();
  const viewObjectMetadata = handleFindObjItems(CoreObjectNameSingular.View); // Lấy objectMetadata cho View

  // Gọi hook ở cấp cao nhất, sử dụng EMPTY_MUTATION nếu metadata không tồn tại
  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: viewObjectMetadata ? CoreObjectNameSingular.View : '', // Truyền tên đối tượng chỉ khi metadata tồn tại
  });

  const [createView, { loading }] = useMutation(
    viewObjectMetadata ? createOneRecordMutation : EMPTY_MUTATION, // Sử dụng EMPTY_MUTATION nếu metadata không tồn tại
    {
      onCompleted: () => {
        onBack(); // Đóng form sau khi tạo thành công
      },
      onError: (err) => {
        setErrorMessage(err.message); // Lưu thông báo lỗi
        console.error('Error creating view:', err);
      },
    },
  );

  const handleCreateView = async () => {
    setErrorMessage(null); // Reset lỗi trước khi gọi API

    // Kiểm tra metadata và mutation hook trước khi gọi API
    if (!viewObjectMetadata) {
      setErrorMessage('View object metadata not found. Cannot create view.');
      console.error('View object metadata not found. Cannot create view.');
      return;
    }

    if (!createView) {
      setErrorMessage('Mutation hook not initialized.');
      console.error('Mutation hook not initialized.');
      return;
    }

    const input = {
      id: uuidv4(), // Tạo UUID mới
      name: viewName,
      icon: viewType === 'table' ? 'IconTable' : 'IconLayoutKanban', // Icon dựa trên loại view
      key: null,
      kanbanFieldMetadataId: viewType === 'kanban' ? kanbanFieldId : '', // Chỉ thêm khi là kanban
      type: viewType,
      objectMetadataId: viewObjectMetadata.id, // Lấy ID từ objectMetadata
    };

    await createView({ variables: { input } });
  };

  // Hiển thị thông báo lỗi nếu không tìm thấy metadata
  if (!viewObjectMetadata) {
    return (
      <div className="grid gap-4 p-4">
        <p className="text-red-500 text-sm col-span-4 text-center">
          View object metadata not found. Cannot create view.
        </p>
      </div>
    );
  }

  // Render form khi metadata tồn tại
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="viewName" className="text-right">
          Name
        </Label>
        <Input id="viewName" value={viewName} onChange={e => setViewName(e.target.value)} className="col-span-3" />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="viewType" className="text-right">
          View type
        </Label>
        <Select value={viewType} onValueChange={setViewType}>
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select a view type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="table">
              <div className="flex items-center gap-2">
                <IconTable size={16} />
                Table
              </div>
            </SelectItem>
            <SelectItem value="kanban">
              <div className="flex items-center gap-2">
                <IconLayoutKanban size={16} />
                Kanban
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      {viewType === 'kanban' && ( // Chỉ hiển thị Stages khi viewType là 'kanban'
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="kanbanField" className="text-right">
            Kanban Field
          </Label>
          {/* Đây sẽ là Select cho Kanban Field, tạm thời là Input */}
          <Input id="kanbanField" value={kanbanFieldId} onChange={e => setKanbanFieldId(e.target.value)} className="col-span-3" placeholder="Enter Kanban Field ID" />
        </div>
      )}
      {errorMessage && ( // Hiển thị lỗi nếu có
        <p className="text-red-500 text-sm col-span-4 text-center">{errorMessage}</p>
      )}
      <div className="flex justify-end mt-4">
        <Button type="button" onClick={handleCreateView} disabled={loading}>
          {' '}
          {/* Sử dụng type="button" để tránh submit form */}
          {loading ? 'Creating...' : 'Create'}
        </Button>
      </div>
    </div>
  );
};

export default CreateViewForm;

import type { View } from '@/generated/graphql';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { useDeleteOneRecordMutation } from '@/hooks/object-record/use-delete-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { IconDotsVertical, IconEdit, IconHeart, IconTrash } from '@tabler/icons-react';
import { useCallback } from 'react';

type ViewOptionsProps = {
  view: View;
  refetch: () => void;
  onEdit: () => void;
};

const ViewOptions: React.FC<ViewOptionsProps> = ({ view, refetch, onEdit }) => {
  const { deleteOneRecordMutation } = useDeleteOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.View,
  });
  const [deleteRecord] = useMutation(deleteOneRecordMutation);

  const handleDelete = useCallback(async (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await deleteRecord({
        variables: {
          idToDelete: view.id,
        },
      });
      refetch();
    } catch (error) {
      console.error('Error deleting view:', error);
    }
  }, [deleteRecord, view.id, refetch]);

  const handleEdit = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onEdit();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="hover:bg-gray-100 rounded-full h-8 w-8 flex items-center justify-center"
        >
          <IconDotsVertical size={16} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <DropdownMenuItem className="cursor-pointer">
          <IconHeart size={16} className="mr-2" />
          Add to Favorite
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer" onClick={handleEdit}>
          <IconEdit size={16} className="mr-2" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer text-red-500 hover:text-red-500"
          onClick={handleDelete}
        >
          <IconTrash size={16} className="mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ViewOptions;

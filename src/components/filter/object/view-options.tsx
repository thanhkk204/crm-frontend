import type { View } from '@/generated/graphql';
import { useMutation } from '@apollo/client';
import {
  IconDotsVertical,
  IconEdit,
  IconHeart,
  IconTrash,
} from '@tabler/icons-react';
import { useCallback } from 'react';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import { useAuth } from '@/contexts/auth-provider';
import { ViewKeyEnum } from '@/generated/graphql';
import { useWorkspaceFavorites } from '@/hooks/favorites/use-workspace-favorites';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useDeleteOneRecordMutation } from '@/hooks/object-record/use-delete-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';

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

  const { workspaceMember } = useAuth();
  const { workspaceFavorites } = useWorkspaceFavorites();

  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Favorite,
  });
  const [createFavorite] = useMutation(createOneRecordMutation);

  const handleAddToFavorite = useCallback(
    async (event: React.MouseEvent<HTMLElement>) => {
      event.preventDefault();
      event.stopPropagation();
      if (!workspaceMember) {
        toast.error('Could not identify user.');
        return;
      }
      try {
        const input = {
          id: uuidv4(),
          viewId: view.id,
          forWorkspaceMemberId: workspaceMember.id,
          position: workspaceFavorites.length,
        };
        await createFavorite({
          variables: {
            input,
          },
        });
        await refetch();
        toast.success('View added to favorites.');
      } catch (error: any) {
        console.error('Error adding to favorite:', error);
        toast.error(error.message || 'Could not add to favorites.');
      }
    },
    [
      workspaceMember,
      view.id,
      workspaceFavorites.length,
      createFavorite,
      refetch,
    ],
  );

  const handleDelete = useCallback(
    async (event: React.MouseEvent<HTMLElement>) => {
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
    },
    [deleteRecord, view.id, refetch],
  );

  const handleEdit = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onEdit();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="hover:bg-gray-100 rounded-full flex items-center justify-center"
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
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={handleAddToFavorite}
        >
          <IconHeart size={16} className="mr-2" />
          Add to Favorite
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer" onClick={handleEdit}>
          <IconEdit size={16} className="mr-2" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          className={`cursor-pointer text-red-500 hover:text-red-500${view.key === ViewKeyEnum.INDEX ? ' opacity-50 pointer-events-none' : ''}`}
          onClick={view.key === ViewKeyEnum.INDEX ? undefined : handleDelete}
          disabled={view.key === ViewKeyEnum.INDEX}
          title={
            view.key === ViewKeyEnum.INDEX
              ? 'Không thể xóa view mặc định (index)'
              : undefined
          }
        >
          <IconTrash size={16} className="mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ViewOptions;

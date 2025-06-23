import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { IconDotsVertical, IconEdit, IconHeart, IconTrash } from '@tabler/icons-react';

const ViewOptions = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="hover:bg-gray-100 rounded-full h-8 w-8 flex items-center justify-center">
          <IconDotsVertical size={16} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem className="cursor-pointer">
          <IconHeart size={16} className="mr-2" />
          Add to Favorite
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer">
          <IconEdit size={16} className="mr-2" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer  text-red-500 hover:text-red-500">
          <IconTrash size={16} className="mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ViewOptions;

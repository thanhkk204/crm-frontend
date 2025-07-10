import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { IconPlus } from '@tabler/icons-react';

const RolePage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Vai trò tùy chỉnh"
        description="Tạo và quản lý vai trò với quyền hạn tùy chỉnh"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Tạo vai trò mới
          </Button>
        </div>
      </TitleWithDescription>
    </div>
  );
};

export default RolePage;

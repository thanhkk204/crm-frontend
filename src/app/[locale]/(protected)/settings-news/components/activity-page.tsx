import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { IconPlus } from '@tabler/icons-react';

const ActivityPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Nhật ký hoạt động người dùng"
        description="Theo dõi và kiểm soát mọi hoạt động trong hệ thống"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button variant="outline">
            <IconPlus size={16} />
            Xuất nhật ký
          </Button>

          <Button variant="outline">
            <IconPlus size={16} />
            Lọc nâng cao
          </Button>
        </div>
      </TitleWithDescription>
    </div>
  );
};

export default ActivityPage;

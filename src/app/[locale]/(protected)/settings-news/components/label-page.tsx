import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { IconPlus } from '@tabler/icons-react';

const LabelPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Quản lý Nhãn"
        description="Tạo và quản lý nhãn để phân loại dữ liệu"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Tạo nhãn mới
          </Button>
        </div>
      </TitleWithDescription>
    </div>
  );
};

export default LabelPage;

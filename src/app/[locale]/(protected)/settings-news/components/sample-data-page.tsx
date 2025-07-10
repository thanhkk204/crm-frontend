import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { IconPlus } from '@tabler/icons-react';

const SampleDataPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Mẫu dữ liệu"
        description="Tạo và quản lý mẫu dữ liệu chuẩn hóa"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Tạo mẫu mới
          </Button>
        </div>
      </TitleWithDescription>
    </div>
  );
};

export default SampleDataPage;

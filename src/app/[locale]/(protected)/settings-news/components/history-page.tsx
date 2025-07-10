import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { IconPlus } from '@tabler/icons-react';

const HistoryPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Lịch sử hệ thống"
        description="Theo dõi tất cả thay đổi cấu hình và cài đặt hệ thống"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button variant="outline">
            <IconPlus size={16} />
            Xuất lịch sử
          </Button>

          <Button variant="outline">
            <IconPlus size={16} />
            Làm mới
          </Button>
        </div>
      </TitleWithDescription>
    </div>
  );
};

export default HistoryPage;

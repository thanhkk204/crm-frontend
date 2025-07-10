import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { IconPlus } from '@tabler/icons-react';

const IntegrationPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Tích hợp Zalo & Facebook"
        description="Kết nối và đồng bộ dữ liệu từ các kênh"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Thêm tích hợp
          </Button>
        </div>
      </TitleWithDescription>
    </div>
  );
};

export default IntegrationPage;

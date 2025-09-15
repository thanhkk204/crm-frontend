import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import StatisticsCard from '@/components/tasks/statistics-card';
import {
  IconDownload,
  IconEdit,
  IconPlus,
  IconTrash,
} from '@tabler/icons-react';

// eslint-disable-next-line react-refresh/only-export-components
export const labelStats: StatisticsCardProps[] = [
  {
    title: 'Tổng số nhãn',
    value: 4,
    color: 'blue',
    icon: 'IconTags', // hoặc <IconZap size={20} />
  },
  {
    title: 'Nhãn toàn cục',
    value: 3,
    color: 'green',
    icon: 'IconWorld',
  },
  {
    title: 'Tự động gán',
    value: 2,
    color: 'purple',
    icon: 'IconBolt',
  },
  {
    title: 'Nhãn mặc định',
    value: 1,
    color: 'orange',
    icon: 'IconStar',
  },
];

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

      <Card className="flex items-center gap-5 [&>:not(:last-child)]:flex-1 p-4 rounded-sm">
        <InputFilter placeholder="Tìm kiếm nhãn..." />
        <SelectField options={[]} placeholder="Tất cả loại" />
        <SelectField options={[]} placeholder="Tất cả phạm vi" />
        <Button variant="outline">
          <IconDownload size={18} />
          {' '}
          Xuất danh sách
        </Button>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        {labelStats.map((stat, idx) => {
          const key = `${idx}`;
          return (
            <StatisticsCard
              key={key}
              title={stat.title}
              value={stat.value}
              color={stat.color as any}
              icon={stat.icon as any}
              suffix=""
            />
          );
        })}
      </div>

      <Card className="p-6 space-y-5">
        <TitleWithDescription
          title="Danh sách nhãn"
          description="Quản lý tất cả nhãn trong hệ thống"
          classNameTitle="text-base"
        />

        <div className="flex flex-col gap-4">
          {Array.from({ length: 4 })
            ?.fill('')
            ?.map((_, index) => {
              const key = `${index}`;
              return (
                <div
                  key={key}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: 'rgb(245, 158, 11)' }}
                    >
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">VIP</h4>
                        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground text-xs">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            className="lucide lucide-zap w-3 h-3 mr-1"
                          >
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                          </svg>
                          Tự động
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-primary/80 bg-green-100 text-green-800">
                          Khách hàng
                        </div>
                        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-primary/80 bg-indigo-100 text-indigo-800">
                          Toàn cục
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline">
                      <IconEdit size={20} />
                    </Button>
                    <Button variant="outline">
                      <IconTrash size={20} />
                    </Button>
                  </div>
                </div>
              );
            })}
        </div>
      </Card>

      <Card className="p-6 space-y-5">
        <TitleWithDescription
          title="Quy tắc tự động gán"
          description="Cấu hình quy tắc tự động gán nhãn dựa trên điều kiện"
          classNameTitle="text-base"
        />

        <div className="flex flex-col gap-4">
          {Array.from({ length: 2 })
            ?.fill('')
            ?.map((_, index) => {
              const key = `${index}`;
              return (
                <div key={key} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: 'rgb(245, 158, 11)' }}
                      >
                      </div>
                      <h4 className="font-medium">VIP</h4>
                      <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-primary/80 bg-green-100 text-green-800">
                        Khách hàng
                      </div>
                    </div>
                    <Button variant="outline">
                      <IconEdit size={20} />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="font-medium">revenue</span>
                      <span>&gt;</span>
                      <span className="font-medium">100000000</span>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </Card>
    </div>
  );
};

export default LabelPage;

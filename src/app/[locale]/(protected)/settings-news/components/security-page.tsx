import type { StatisticsCardProps } from '@/components/tasks/statistics-card';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import TextDescription from '@/components/design/text-description';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { Label } from '@/components/shadcn-ui/label';
import StatisticsCard from '@/components/tasks/statistics-card';
import { IconPlus } from '@tabler/icons-react';

// eslint-disable-next-line react-refresh/only-export-components
export const userSecurityStats: StatisticsCardProps[] = [
  {
    title: 'Người dùng có 2FA',
    value: 1,
    color: 'green',
    icon: 'IconShield',
  },
  {
    title: 'Phiên hoạt động',
    value: 4,
    color: 'blue',
    icon: 'IconDeviceDesktop',
  },
  {
    title: 'Tài khoản bị khóa',
    value: 0,
    color: 'red',
    icon: 'IconLock',
  },
  {
    title: 'Mức độ bảo mật',
    value: 'Cao',
    color: 'purple',
    icon: 'IconStar',
  },
];

const SecurityPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Cài đặt bảo mật"
        description="Quản lý xác thực, phiên đăng nhập và bảo mật dữ liệu"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-xl"
      >
        <div className="flex items-center gap-5">
          <Button>
            <IconPlus size={16} />
            Lưu cài đặt
          </Button>
        </div>
      </TitleWithDescription>
      {/* --- Security Settings Sections --- */}
      <div className="grid grid-cols-2 gap-5">
        <Card className="p-6 mt-6">
          <TitleWithDescription
            title="Xác thực người dùng"
            description="Cài đặt bảo mật đăng nhập"
            classNameTitle="text-base"
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-5">
              <div className="flex flex-col gap-[2px]">
                <Label className="leading-5 cursor-pointer" htmlFor="sssssw222">Bắt buộc 2FA cho Quản lý</Label>
                <TextDescription>Chỉ cho phép IP xác định</TextDescription>
              </div>
              <SwitchField
                name="sssssw222"
              />
            </div>

            <div className="flex items-end gap-2">
              <InputField
                label="Giới hạn đăng nhập sai"
                type="number"
                value={8}
                className="w-16 h-8 pr-1"
                classWapper="[&>div]:flex [&>div]:gap-2 [&>div]:items-center"
                endContent={(
                  <TextDescription>
                    lần, khóa trong
                  </TextDescription>
                )}
              />

              <InputField
                type="number"
                value={8}
                className="w-16 h-8 pr-1"
                classWapper="[&>div]:flex [&>div]:gap-2 [&>div]:items-center"
                endContent={(
                  <TextDescription>
                    phút
                  </TextDescription>
                )}
              />
            </div>

            <InputField
              label="Thời gian chờ phiên"
              type="number"
              value={8}
              className="w-16 h-8 pr-1"
              classWapper="[&>div]:flex [&>div]:gap-2 [&>div]:items-center"
              endContent={(
                <TextDescription>
                  phút không hoạt động
                </TextDescription>
              )}
            />
          </TitleWithDescription>
        </Card>

        <Card className="p-6 mt-6">
          <TitleWithDescription
            title="Kiểm soát truy cập"
            description="Hạn chế IP và thiết bị"
            classNameTitle="text-base"
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-5">
              <div className="flex flex-col gap-[2px]">
                <Label className="leading-5 cursor-pointer" htmlFor="ss">Hạn chế IP</Label>
                <TextDescription>Chỉ cho phép IP xác định</TextDescription>
              </div>
              <SwitchField
                name="ss"
              />
            </div>

            <div className="flex items-center justify-between gap-5">
              <div className="flex flex-col gap-[2px]">
                <Label className="leading-5 cursor-pointer" htmlFor="ssss">Tin cậy thiết bị</Label>
                <TextDescription>Ghi nhớ thiết bị đăng nhập</TextDescription>
              </div>
              <SwitchField
                name="ssss"
              />
            </div>

            <div className="flex items-center justify-between gap-5">
              <div className="flex flex-col gap-[2px]">
                <Label className="leading-5 cursor-pointer" htmlFor="sssssss">Mã hóa dữ liệu</Label>
                <TextDescription>Mã hóa thông tin nhạy cảm</TextDescription>
              </div>
              <SwitchField
                name="sssssss"
              />
            </div>

            <TextAreaField
              label="Danh sách IP được phép"
              rows={4}
              placeholder="192.168.1.1 10.0.0.0/24 Mỗi IP/subnet một dòng"
            />
          </TitleWithDescription>
        </Card>
      </div>

      <Card className="p-6 mt-6">
        <TitleWithDescription
          title="Chính sách mật khẩu"
          description="Quy định về độ phức tạp mật khẩu"
          classNameTitle="text-base"
          className="space-y-5"
        >
          <div className="grid grid-cols-2 gap-5">
            <div className="flex flex-col gap-4">
              <InputField
                label="Độ dài tối thiểu"
                type="number"
                value={8}
                className="w-16 h-8 pr-1"
              />

              <InputField
                label="Hết hạn sau (ngày)"
                type="number"
                value={90}
                className="w-16 h-8 pr-1"
              />
            </div>
            <div className="flex flex-col mt-2 gap-4">
              <SwitchField
                name="ss"
                label="Yêu cầu chữ hoa"
                position="left"
                classWapper="justify-between gap-3"
              />
              <SwitchField
                name="ssss"
                label="Yêu cầu chữ thường"
                position="left"
                classWapper="justify-between gap-3"
              />
              <SwitchField
                name="wwwww"
                label="Yêu cầu số"
                position="left"
                classWapper="justify-between gap-3"
              />
              <SwitchField
                name="ssshshhshs"
                label="Yêu cầu ký tự đặc biệt"
                position="left"
                classWapper="justify-between gap-3"
              />
            </div>
          </div>
        </TitleWithDescription>

      </Card>

      <div className="grid grid-cols-4 gap-3">
        {userSecurityStats.map((stat, idx) => {
          const key = `${idx}`;
          return (
            <StatisticsCard
              key={key}
              {...stat}
              suffix=""
            />
          );
        })}
      </div>
    </div>
  );
};

export default SecurityPage;

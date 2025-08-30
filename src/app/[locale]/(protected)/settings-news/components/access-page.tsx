/* eslint-disable react-refresh/only-export-components */
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextDescription from '@/components/design/text-description';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { Label } from '@/components/shadcn-ui/label';
import { IconEdit, IconPlus } from '@tabler/icons-react';

// types.ts
export type GeneralAccessSetting = {
  workTimeLimit: boolean;
  startTime: string;
  endTime: string;
  requireAuthOutside: boolean;
  notifyAccess: boolean;
};

export type UserAccessRule = {
  id: string;
  name: string;
  role: string;
  lastAccess: string;
  workTime: string;
  allowOutside: boolean;
  ipLimit: string;
  status: 'active' | 'inactive';
};

export type AccessLog = {
  id: string;
  name: string;
  status: 'success' | 'blocked';
  message: string;
  time: string;
  ip: string;
  device: string;
  reason?: string;
};

// fakeData.ts
export const generalAccessSetting: GeneralAccessSetting = {
  workTimeLimit: true,
  startTime: '08:00 AM',
  endTime: '05:00 PM',
  requireAuthOutside: true,
  notifyAccess: true,
};

export const userAccessRules: UserAccessRule[] = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    role: 'sales',
    lastAccess: '15:30:00 11/6/2025',
    workTime: '09:00 - 18:00',
    allowOutside: false,
    ipLimit: '192.168.1.0/24',
    status: 'active',
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    role: 'manager',
    lastAccess: '16:45:00 11/6/2025',
    workTime: '08:00 - 19:00',
    allowOutside: true,
    ipLimit: 'Không có',
    status: 'active',
  },
];

export const accessLogs: AccessLog[] = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    status: 'success',
    message: 'Đăng nhập thành công',
    time: '15:30:00 11/6/2025',
    ip: '192.168.1.100',
    device: 'Chrome/Windows',
  },
  {
    id: '2',
    name: 'Lê Minh Chánh',
    status: 'blocked',
    message: 'Đăng nhập bị chặn',
    time: '19:30:00 11/6/2025',
    ip: '192.168.1.101',
    device: 'Firefox/Windows',
    reason: 'Ngoài giờ làm việc',
  },
];

// Switch.tsx
export const Switch = ({ checked }: { checked: boolean }) => (
  <button
    className={`w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${
      checked ? 'bg-blue-600' : 'bg-gray-300'
    } relative`}
    type="button"
    tabIndex={-1}
  >
    <span
      className={`inline-block w-5 h-5 transform bg-white rounded-full shadow absolute top-0.5 left-0.5 transition-transform duration-200 ${
        checked ? 'translate-x-5' : ''
      }`}
    />
  </button>
);

export const GeneralAccessSettings = () => (
  <Card className="p-6">
    <TitleWithDescription
      classNameTitle="text-base"
      title="Cài đặt Chung"
      description="Thiết lập quy tắc truy cập toàn hệ thống"
      className="space-y-4"
    >
      <div className="flex items-center justify-between gap-5">
        <div className="flex flex-col gap-[2px]">
          <Label className="leading-5 cursor-pointer" htmlFor="sssssw222">
            Giới hạn giờ làm việc
          </Label>
          <TextDescription>Hạn chế truy cập ngoài giờ làm việc</TextDescription>
        </div>
        <SwitchField name="sssssw222" />
      </div>

      <div className="bg-gray-50 rounded-lg p-4 gap-6 mb-4 grid grid-cols-2">
        <InputField type="time" label="Giờ bắt đầu" />
        <InputField type="time" label="Giờ kết thúc" />
      </div>

      <div className="flex items-center justify-between gap-5">
        <div className="flex flex-col gap-[2px]">
          <Label className="leading-5 cursor-pointer" htmlFor="sssssw222">
            Xác thực ngoài giờ
          </Label>
          <TextDescription>
            Yêu cầu xác thực bổ sung khi truy cập ngoài giờ
          </TextDescription>
        </div>
        <SwitchField name="sssssw222" />
      </div>

      <div className="flex items-center justify-between gap-5">
        <div className="flex flex-col gap-[2px]">
          <Label className="leading-5 cursor-pointer" htmlFor="sssssw222">
            Thông báo truy cập
          </Label>
          <TextDescription>
            Gửi thông báo khi có truy cập ngoài giờ
          </TextDescription>
        </div>
        <SwitchField name="sssssw222" />
      </div>
    </TitleWithDescription>
  </Card>
);

// UserAccessRules.tsx
export const UserAccessRules = ({ rules }: { rules: UserAccessRule[] }) => (
  <Card className="p-6 space-y-4">
    <TitleWithDescription
      classNameTitle="text-base"
      title="Quy tắc truy cập người dùng"
      description="Thiết lập quy tắc riêng cho từng người dùng"
      className="flex items-center justify-between gap-4"
    >
      <Button>
        <IconPlus size={16} />
        {' '}
        Thêm quy tắc
      </Button>
    </TitleWithDescription>
    <div className="space-y-4">
      {rules.map(u => (
        <div
          key={u.id}
          className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg px-4 py-3 bg-white"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
              👤
            </div>
            <div>
              <div className="font-semibold">{u.name}</div>
              <div className="text-gray-500 text-sm">
                {u.role}
                {' '}
                • Truy cập cuối:
                {u.lastAccess}
              </div>
            </div>
          </div>
          <div className="text-sm mt-2 md:mt-0">
            Giờ làm việc:
            {u.workTime}
          </div>
          <div className="text-sm mt-2 md:mt-0">
            Ngoài giờ:
            <span className="font-medium">
              {u.allowOutside ? 'Cho phép' : 'Không cho phép'}
            </span>
          </div>
          <div className="text-sm mt-2 md:mt-0">
            Hạn chế IP:
            <span className="font-medium">{u.ipLimit}</span>
          </div>
          <div className="flex items-center gap-2 mt-2 md:mt-0">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
              Hoạt động
            </span>
            <Button variant="outline" size="icon">
              <IconEdit size={16} />
            </Button>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

export const AccessLogList = ({ logs }: { logs: AccessLog[] }) => (
  <Card className="p-6">
    <TitleWithDescription
      title="Nhật ký truy cập"
      description="Theo dõi các lần truy cập và vi phạm"
      className="space-y-4"
    >
      <div className="space-y-3">
        {logs.map(log => (
          <div
            key={log.id}
            className="flex flex-col md:flex-row md:items-center md:justify-between border rounded-lg px-4 py-3 bg-white"
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-3 h-3 rounded-full ${log.status === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
              />
              <span className="font-semibold">{log.name}</span>
              <span className="text-gray-500 text-sm">{log.message}</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-2 text-sm mt-2 md:mt-0">
              <span>{log.time}</span>
              <span>
                {log.ip}
                {' '}
                •
                {log.device}
              </span>
              {log.status === 'blocked' && log.reason && (
                <span className="text-red-500">{log.reason}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </TitleWithDescription>
  </Card>
);

const AccessPage = () => {
  return (
    <TitleWithDescription
      title="Kiểm soát truy cập theo thời gian"
      description="Quản lý quyền truy cập crm theo thời gian và thiết bị"
      classNameTitle="text-xl"
      className="space-y-5"
    >
      <div className="space-y-6">
        <GeneralAccessSettings />
        <UserAccessRules rules={userAccessRules} />
        <AccessLogList logs={accessLogs} />
      </div>
    </TitleWithDescription>
  );
};

export default AccessPage;

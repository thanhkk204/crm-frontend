'use client';
import ImageUploadField from '@/components/custom-fields/image-upload-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import WapperField from '@/components/custom-fields/wapper-field';
import TitleWithDescription from '@/components/design/title-with-description';
import { SelectScrollCurrency } from '@/components/selects-scroll/select-scroll-currency';
import { SelectScrollDateFormat } from '@/components/selects-scroll/select-scroll-date-format';
import { SelectScrollLanguage } from '@/components/selects-scroll/select-scroll-language';
import { SelectScrollTimezone } from '@/components/selects-scroll/select-scroll-timezone';
import Appearance from '@/components/settings/appearance/appearance';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { themeAppearance } from '@/configs/appearance';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@radix-ui/react-select';
import { IconPlus } from '@tabler/icons-react';

const mainColors = [
  'bg-blue-500',
  'bg-green-400',
  'bg-purple-400',
  'bg-yellow-400',
  'bg-pink-400',
  'bg-indigo-400',
  'bg-red-400',
  'bg-teal-400',
];

const UiPage = () => {
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Giao diện & Ngôn ngữ"
        description="Tùy chỉnh giao diện và cài đặt ngôn ngữ hệ thống"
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Giao diện */}
        <Card className="p-6 flex flex-col gap-4">
          <TitleWithDescription
            classNameTitle="text-base"
            title="Giao diện"
            description="Tùy chỉnh giao diện hệ thống"
          />
          {/* Chủ đề */}
          <WapperField label="Chủ đề">
            <div className="flex items-center gap-4">
              {themeAppearance?.map((item) => {
                return (
                  <Appearance
                    key={item?.value}
                    color={item?.value?.toLocaleLowerCase() as any}
                    text={item?.text}
                  />
                );
              })}
            </div>
          </WapperField>

          <WapperField label="Màu chính">
            <div className="flex gap-3 flex-wrap">
              {mainColors.map((color, idx) => {
                const key = `key-${idx}`;
                return (
                  <Badge
                    key={key}
                    className={`w-10 h-10 rounded-lg cursor-pointer ${color} hover:${color}`}
                  />
                );
              })}
            </div>
          </WapperField>

          <WapperField label="Logo công ty">
            <ImageUploadField />
          </WapperField>

          <InputField
            label="Tên công ty"
            placeholder="Tên công ty"
          />

          <InputField
            label="Tên hệ thống"
            placeholder="CRM System"
          />
        </Card>

        {/* Ngôn ngữ & Địa phương */}
        <Card className="p-6 flex flex-col gap-4">
          <TitleWithDescription
            classNameTitle="text-base"
            title="Ngôn ngữ & địa phương"
            description="Cài đặt ngôn ngữ và định dạng"
          />
          <SelectScrollLanguage
            label="Ngôn ngữ chính"
            placeholder="Chọn ngôn ngữ"
          />
          <SelectScrollTimezone
            label="Múi giờ"
            placeholder="Chọn múi giờ"
          />
          <SelectScrollDateFormat
            label="Định dạng ngày"
            placeholder="Chọn định dạng ngày"
          />

          <SelectField
            options={[
              {
                value: '1,000.00',
                label: '1,000.00',
              },
            ]}
            label="Định dạng số"
            placeholder="Chọn định dạng số"
          />

          <SelectScrollCurrency
            label="Đơn vị tiền tệ"
            placeholder="Chọn đơn vị tiền tệ"
          />
        </Card>

      </div>
      {/* Quản lý Ngôn ngữ */}
      <Card className="p-6 mb-5">
        <TitleWithDescription
          classNameTitle="text-lg"
          title="Quản lý Ngôn ngữ"
          description="Quản lý các ngôn ngữ được hỗ trợ trong hệ thống"
        />
        <div className="flex flex-col gap-3 mt-4">
          {/* Language Card */}
          {[
            { code: 'VN', name: 'Tiếng Việt', desc: 'Vietnamese', percent: 100, active: true },
            { code: 'US', name: 'English', desc: 'English', percent: 95, active: true },
            { code: 'CN', name: '中文', desc: 'Chinese', percent: 60, active: false },
          ].map(lang => (
            <Card key={lang.code} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-4">
                <Badge className="w-10 h-10 text-base flex items-center justify-center rounded-full bg-gray-100 text-gray-700">{lang.code}</Badge>
                <div>
                  <div className="font-semibold">{lang.name}</div>
                  <div className="text-xs text-gray-500">{lang.desc}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 min-w-[200px]">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-medium">
                    {lang.percent}
                    %
                  </span>
                  <div className="w-24 h-2 bg-gray-200 rounded mt-1">
                    <div
                      className={`h-2 rounded ${lang.active ? 'bg-blue-500' : 'bg-blue-300'}`}
                      style={{ width: `${lang.percent}%` }}
                    />
                  </div>
                </div>
                <Badge variant={lang.active ? 'default' : 'secondary'}>
                  {lang.active ? 'Đang dùng' : 'Tắt'}
                </Badge>
                <input type="checkbox" className="switch" defaultChecked={lang.active} />
              </div>
            </Card>
          ))}
          <Button variant="outline" className="mt-2 w-fit gap-1">
            <span className="text-lg">+</span>
            {' '}
            Thêm ngôn ngữ mới
          </Button>
        </div>
      </Card>

      {/* Cài đặt nâng cao */}
      <Card className="p-6">
        <TitleWithDescription
          classNameTitle="text-lg"
          title="Cài đặt nâng cao"
          description="Các tuỳ chọn giao diện nâng cao"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span>Thu gọn thanh bên mặc định</span>
              <input type="checkbox" className="switch" />
            </div>
            <div className="flex items-center justify-between">
              <span>Tự động lưu</span>
              <input type="checkbox" className="switch" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span>Cho phép người dùng tuỳ chỉnh</span>
              <input type="checkbox" className="switch" defaultChecked />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span>Số dòng trên mỗi trang</span>
              <Select defaultValue="20">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Chọn số dòng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 dòng</SelectItem>
                  <SelectItem value="20">20 dòng</SelectItem>
                  <SelectItem value="50">50 dòng</SelectItem>
                  <SelectItem value="100">100 dòng</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <span className="block mb-1">CSS tuỳ chỉnh</span>
              <textarea
                className="input w-full min-h-[80px] border rounded p-2 text-sm"
                placeholder="/* Nhập CSS tuỳ chỉnh của bạn */"
              />
              <div className="text-xs text-gray-400 mt-1">
                Lưu ý: CSS tuỳ chỉnh có thể ảnh hưởng đến giao diện hệ thống
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default UiPage;

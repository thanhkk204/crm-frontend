'use client';
import type { IModalDefaultProps } from '@/types/default';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import TextWithIcon from '@/components/design/text-with-icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { Dialog, DialogBody, DialogContent, DialogControl, DialogDescription, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';

type ModalCustomerProps = {
} & IModalDefaultProps;

export function ModalCustomer({ open, onClose }: ModalCustomerProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose?.();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
        <DialogHeader className="border-b pb-4">
          <DialogTitle>Thêm khách hàng mới</DialogTitle>
          <DialogDescription>Nhập thông tin chi tiết khách hàng</DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <TextWithIcon
                      icon="IconUser"
                      title="Thông tin cơ bản"
                      description="Thông tin liên hệ chính"
                      color="orange"
                    />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      name="firstName"
                      required
                      placeholder="Nguyễn"
                      label="Họ"
                      className="bg-white"
                    />

                    <InputField
                      name="lastName"
                      required
                      placeholder="Văn An"
                      label="Tên"
                      className="bg-white"
                    />
                  </div>
                  <InputField
                    name="email"
                    required
                    placeholder="email@company.com"
                    label="Email"
                    className="bg-white"
                  />

                  <InputField
                    name="phone"
                    required
                    placeholder="0901234567"
                    label="Số điện thoại"
                    className="bg-white"
                  />

                  <InputField
                    name="phone"
                    placeholder="Tên công ty"
                    label="Công ty"
                    className="bg-white"
                  />

                  <InputField
                    name="position"
                    placeholder="CEO, Manager, ..."
                    label="Chức vụ"
                    className="bg-white"
                  />
                </CardContent>
              </Card>

              <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <TextWithIcon
                      icon="IconUser"
                      title="Thông tin doanh nghiệp"
                      description="Phân loại và ngành nghề"
                      color="blue"
                    />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <SelectField
                    options={[]}
                    placeholder="Chọn ngành nghề"
                    name="industry"
                    label="Ngành nghề"
                  />

                  <SelectField
                    options={[]}
                    placeholder="Chọn quy mô"
                    name="companySize"
                    label="Quy mô công ty"
                  />

                  <SelectField
                    options={[]}
                    placeholder="Chọn phân loại"
                    name="customerType"
                    label="Phân loại khách hàng"
                  />

                  <SelectField
                    options={[]}
                    placeholder="Chọn trạng thái"
                    name="status"
                    label="Trạng thái"
                  />

                  <SelectField
                    options={[]}
                    placeholder="Chọn kênh liên lạc"
                    name="preferredContact"
                    label="Kênh liên lạc ưa thích"
                  />
                </CardContent>
              </Card>
            </div>

            <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TextWithIcon
                    icon="IconMap"
                    title="Thông tin địa chỉ"
                    description="Địa chỉ liên hệ và giao hàng"
                    color="purple"
                  />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <TextAreaField
                  name="address"
                  label="Địa chỉ"
                  placeholder="123 Đường ABC, Phường XYZ, Quận DEF, TP. GHI"
                  rows={3}
                  className="bg-white"
                />
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
              <CardContent className="p-4">
                <TextWithIcon
                  icon="IconSparkles"
                  title="Gợi ý AI"
                  description={'Dựa trên thông tin đã nhập, khách hàng này có thể phù hợp với phân loại "Đồng" và sản phẩm "CRM Starter"'}
                  color="green"
                />
              </CardContent>
            </Card>
          </form>
        </DialogBody>

        <DialogControl />
      </DialogContent>
    </Dialog>
  );
}

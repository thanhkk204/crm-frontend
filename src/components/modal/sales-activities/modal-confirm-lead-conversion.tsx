'use client';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import { Avatar, AvatarFallback } from '@/components/shadcn-ui/avatar';
import { Button } from '@/components/shadcn-ui/button';
import { DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { IconCheck, IconUser } from '@tabler/icons-react';
import { useState } from 'react';

type ModalConfirmLeadConversionProps = {
  leadData?: {
    name: string;
    company: string;
    value: string;
  };
  onConfirm?: (productId: string) => void;
} & IModalDefaultProps;

const ModalConfirmLeadConversion: FC<ModalConfirmLeadConversionProps> = ({
  open,
  onClose,
  // eslint-disable-next-line react/no-unstable-default-props
  leadData = {
    name: 'Nguyễn Văn A',
    company: 'ABC Corp',
    value: '50.0M VND',
  },
  onConfirm,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<string>('iot-solutions');

  const productOptions = [
    { label: 'IoT Solutions', value: 'iot-solutions' },
    { label: 'Cloud Services', value: 'cloud-services' },
    { label: 'AI Analytics', value: 'ai-analytics' },
    { label: 'Mobile App Development', value: 'mobile-dev' },
  ];

  const handleConfirm = () => {
    onConfirm?.(selectedProduct);
    onClose?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Xác nhận chuyển đổi
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form className="space-y-6">
            {/* Lead Information */}
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12 bg-green-100">
                <AvatarFallback className="bg-green-100 text-green-700">
                  <IconUser size={20} />
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-base">{leadData.name}</h3>
                <p className="text-sm text-gray-600">{leadData.company}</p>
                <p className="text-lg font-semibold text-green-600">{leadData.value}</p>
              </div>
            </div>

            {/* Product Selection */}
            <SelectField
              options={productOptions}
              selected={selectedProduct}
              onChangeSelected={value => setSelectedProduct(value as string)}
              placeholder="Chọn sản phẩm"
              classWapper="w-full"
              label="Sản phẩm khách hàng mua"
              required
            />

            {/* Conversion Details */}
            <div className="bg-green-50 p-4 rounded-lg space-y-2">
              <h4 className="font-medium text-sm text-gray-700 mb-3">
                Điều gì sẽ xảy ra:
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <IconCheck size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Lead được chuyển thành trạng thái "Đã chuyển đổi"</span>
                </div>
                <div className="flex items-start space-x-2">
                  <IconCheck size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Deal mới sẽ được tạo trong hệ thống</span>
                </div>
                <div className="flex items-start space-x-2">
                  <IconCheck size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Bắt đầu quy trình thực hiện dự án</span>
                </div>
                <div className="flex items-start space-x-2">
                  <IconCheck size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Sản phẩm:
                    {productOptions.find(p => p.value === selectedProduct)?.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Confirmation Question */}
            <div className="text-sm text-gray-700">
              Bạn có chắc chắn muốn chuyển lead này thành khách hàng không?
            </div>
          </form>
        </DialogBody>

        <DialogFooter className="flex justify-end space-x-3">
          <Button
            variant="outline"
            onClick={handleClose}
            className="px-6"
          >
            Hủy
          </Button>
          <Button
            onClick={handleConfirm}
            className="px-6 bg-green-600 hover:bg-green-700 text-white"
          >
            <IconCheck size={16} className="mr-2" />
            Xác nhận chuyển đổi
          </Button>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalConfirmLeadConversion;

'use client';
import type { FC } from 'react';
import type { Lead } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { IconCheck } from '@tabler/icons-react';
import { useState } from 'react';
import SelectScrollProduct from '@/components/selects-scroll/select-scroll-product';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';
import { useTransferLeadMutation } from '@/generated/graphql';
import { numberMoneyVND } from '@/utils/functions';

type ModalConfirmLeadConversionProps = {
  lead?: Lead;
  onConfirm?: (productId: string) => void;
  reload?: () => void;
} & IModalDefaultProps;

const ModalConfirmLeadConversion: FC<ModalConfirmLeadConversionProps> = ({
  open,
  onClose,
  lead,
  reload,
}) => {
  const [transferLead, { loading }] = useTransferLeadMutation();
  const [selectedProduct, setSelectedProduct] = useState<
    IOptionSelect | undefined
  >();

  const handleClose = () => {
    setSelectedProduct(undefined);
    onClose?.();
  };

  const handleConfirm = () => {
    if (!lead && !selectedProduct) {
      return;
    }
    transferLead({
      variables: {
        input: {
          leadId: lead?.id,
          productId: selectedProduct?.value as string,
        },
      },
      onCompleted: () => {
        reload?.();
        handleClose();
      },
    });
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
              <AvatarPlaceholder
                className="h-12 w-12 text-lg"
                name={lead?.name ?? ''}
                placeholderColorSeed={lead?.id}
                limit={2}
              />
              <div>
                <h3 className="font-semibold text-base">{lead?.name ?? '-'}</h3>
                <p className="text-sm text-gray-600">{lead?.jobTitle ?? '-'}</p>
                <p className="text-lg font-semibold text-green-600">
                  {numberMoneyVND(lead?.expectedValue ?? 0)}
                  {' '}
                  đ
                </p>
              </div>
            </div>

            {open && (
              <SelectScrollProduct
                selected={selectedProduct?.value}
                onChangeSelected={(_, originValue) => {
                  setSelectedProduct(originValue as IOptionSelect);
                }}
                placeholder="Chọn sản phẩm"
                classWapper="w-full"
                label="Sản phẩm khách hàng mua"
                required
              />
            )}
            {/* Conversion Details */}
            <div className="bg-green-50 p-4 rounded-lg space-y-2">
              <h4 className="font-medium text-sm text-gray-700 mb-3">
                Điều gì sẽ xảy ra:
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <IconCheck
                    size={16}
                    className="text-green-600 mt-0.5 flex-shrink-0"
                  />
                  <span>Lead được chuyển thành trạng thái "Đã chuyển đổi"</span>
                </div>
                <div className="flex items-start space-x-2">
                  <IconCheck
                    size={16}
                    className="text-green-600 mt-0.5 flex-shrink-0"
                  />
                  <span>Deal mới sẽ được tạo trong hệ thống</span>
                </div>
                <div className="flex items-start space-x-2">
                  <IconCheck
                    size={16}
                    className="text-green-600 mt-0.5 flex-shrink-0"
                  />
                  <span>Bắt đầu quy trình thực hiện dự án</span>
                </div>
                {selectedProduct && (
                  <div className="flex items-start space-x-2">
                    <IconCheck
                      size={16}
                      className="text-green-600 mt-0.5 flex-shrink-0"
                    />
                    <span>
                      Sản phẩm:
                      {selectedProduct?.label ?? '-'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Confirmation Question */}
            <div className="text-sm text-gray-700">
              Bạn có chắc chắn muốn chuyển lead này thành khách hàng không?
            </div>
          </form>
        </DialogBody>

        <DialogFooter className="flex justify-end space-x-3">
          <Button variant="outline" onClick={handleClose} className="px-6">
            Hủy
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedProduct || loading}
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

'use client';

import { DialogTitle } from '@radix-ui/react-dialog';
import { useState } from 'react';
import { toast } from 'sonner';
import DatePickerV2 from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { Textarea } from '@/components/shadcn-ui/textarea';
import { MultiSelect } from '@/components/ui/multi-select';
import { RadioGroup } from '@/components/ui/radio-group';
import {
  PackageTypeEnum,
  useCreateOnePackageMutation,
  useFindManyProductQuery,
} from '@/generated/graphql';

type ModalAddPackageProps = {
  open: boolean;
  onClose: () => void;
};

const ModalAddPackage = ({ open, onClose }: ModalAddPackageProps) => {
  const [packageName, setPackageName] = useState('');
  // Sử dụng enum đúng chuẩn BE: 'TRIAL' hoặc 'LICENSE'
  const [packageType, setPackageType] = useState<PackageTypeEnum>(
    PackageTypeEnum.TRIAL,
  );
  const [packageDuration, setPackageDuration] = useState<Date | undefined>(
    undefined,
  );
  const [packagePrice, setPackagePrice] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [packageDescription, setPackageDescription] = useState('');
  const [createOnePackage, { loading }] = useCreateOnePackageMutation();

  const handleSubmit = async () => {
    try {
      await createOnePackage({
        variables: {
          input: {
            name: packageName,
            type: packageType,
            duration: packageDuration
              ? Number.parseFloat(packageDuration.toString())
              : 0,
            price: packagePrice ? Number.parseFloat(packagePrice) : 0,
            productIds: selectedProducts,
            description: packageDescription,
          },
        },
      });
      toast.success('Tạo gói thành công');
      onClose();
    } catch (error) {
      toast.error('Tạo gói thất bại');
      console.error(error);
    }
  };

  const { data: productsData } = useFindManyProductQuery({
    variables: {
      productFilterInput: {},
    },
  });

  const productOptions
    = productsData?._findManyProduct?.map(product => ({
      label: product?.name || '',
      value: product?.id || '',
    })) || [];

  return (
    <NonModalDialog
      open={open}
      onOpenChange={() => {
        onClose();
        toast.success('Đã đóng modal thêm gói!');
      }}
    >
      <div className="sm:max-w-[600px]">
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thêm gói</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="packageName" className="text-right">
                  Tên gói
                </Label>
                <Input
                  id="packageName"
                  value={packageName}
                  onChange={e => setPackageName(e.target.value)}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Kiểu gói</Label>
                <RadioGroup
                  defaultValue={PackageTypeEnum.TRIAL}
                  onValueChange={val =>
                    setPackageType(
                      val === PackageTypeEnum.TRIAL
                        ? PackageTypeEnum.TRIAL
                        : PackageTypeEnum.LICENSE,
                    )}
                  className="col-span-3 flex space-x-4"
                  options={[
                    { label: 'Dùng thử', value: PackageTypeEnum.TRIAL },
                    { label: 'Bản quyền', value: PackageTypeEnum.LICENSE },
                  ]}
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="packageDuration" className="text-right">
                  Thời hạn gói
                </Label>
                <div className="col-span-3">
                  <DatePickerV2
                    selected={packageDuration}
                    onSelect={setPackageDuration}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="packagePrice" className="text-right">
                  Giá gói
                </Label>
                <Input
                  id="packagePrice"
                  type="number"
                  value={packagePrice}
                  onChange={e => setPackagePrice(e.target.value)}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="products" className="text-right">
                  Sản phẩm
                </Label>
                <div className="col-span-3">
                  <MultiSelect
                    options={productOptions}
                    selected={selectedProducts}
                    onSelectChange={setSelectedProducts}
                    placeholder="Chọn sản phẩm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="packageDescription" className="text-right">
                  Mô tả
                </Label>
                <Textarea
                  id="packageDescription"
                  value={packageDescription}
                  onChange={e => setPackageDescription(e.target.value)}
                  className="col-span-3"
                />
              </div>
            </div>
          </DialogBody>
          <DialogFooter>
            <div className="flex justify-end">
              <Button onClick={handleSubmit} disabled={loading}>
                {loading ? 'Đang tạo...' : 'Thêm gói'}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </div>
    </NonModalDialog>
  );
};

export default ModalAddPackage;

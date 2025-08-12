'use client';

import type { FC } from 'react';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import WapperField from '@/components/custom-fields/wapper-field';

// Import custom fields
import { Button } from '@/components/shadcn-ui/button';
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { cn } from '@/utils/cn';
import { useFormik } from 'formik';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

type CreateLabelModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: any) => void;
};

// Color options
const colorOptions = [
  { value: '#ef4444', label: 'Đỏ', color: '#ef4444' },
  { value: '#f97316', label: 'Cam', color: '#f97316' },
  { value: '#10b981', label: 'Xanh lá', color: '#10b981' },
  { value: '#3b82f6', label: 'Xanh dương', color: '#3b82f6' },
  { value: '#8b5cf6', label: 'Tím', color: '#8b5cf6' },
  { value: '#ec4899', label: 'Hồng', color: '#ec4899' },
  { value: '#6366f1', label: 'Indigo', color: '#6366f1' },
  { value: '#14b8a6', label: 'Teal', color: '#14b8a6' },
];

// Type options
const typeOptions = [
  { value: 'lead', label: 'Lead' },
  { value: 'deal', label: 'Deal' },
  { value: 'customer', label: 'Khách hàng' },
  { value: 'task', label: 'Tác vụ' },
];

// Scope options
const scopeOptions = [
  { value: 'global', label: 'Toàn cục' },
  { value: 'department', label: 'Phòng ban' },
  { value: 'team', label: 'Nhóm' },
  { value: 'personal', label: 'Cá nhân' },
];

// Auto-assign condition options
const conditionOptions = [
  { value: 'status', label: 'Trạng thái' },
  { value: 'source', label: 'Nguồn' },
  { value: 'priority', label: 'Độ ưu tiên' },
  { value: 'value', label: 'Giá trị' },
  { value: 'region', label: 'Khu vực' },
];

// Operator options
const operatorOptions = [
  { value: 'equals', label: 'Bằng' },
  { value: 'not_equals', label: 'Không bằng' },
  { value: 'contains', label: 'Chứa' },
  { value: 'greater_than', label: 'Lớn hơn' },
  { value: 'less_than', label: 'Nhỏ hơn' },
];

const CreateLabelModal: FC<CreateLabelModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [autoConditions, setAutoConditions] = useState([
    { field: '', operator: '', value: '' },
  ]);

  const formik = useFormik({
    initialValues: {
      name: '',
      color: '#3b82f6',
      type: 'lead',
      scope: 'global',
      isAutoAssign: false,
      hasAutoConditions: false,
    },
    onSubmit: (values) => {
      const submitData = {
        ...values,
        autoConditions: values.hasAutoConditions ? autoConditions : [],
      };
      onSubmit?.(submitData);
      onClose();
      formik.resetForm();
      setAutoConditions([{ field: '', operator: '', value: '' }]);
    },
  });

  const handleAddCondition = () => {
    setAutoConditions(prev => [...prev, { field: '', operator: '', value: '' }]);
  };

  const handleConditionChange = (index: number, field: string, value: string) => {
    setAutoConditions(prev =>
      prev.map((condition, i) =>
        i === index ? { ...condition, [field]: value } : condition,
      ),
    );
  };

  const handleRemoveCondition = (index: number) => {
    if (autoConditions.length > 1) {
      setAutoConditions(prev => prev.filter((_, i) => i !== index));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Tạo nhãn mới
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Tên nhãn */}
            <InputField
              label="Tên nhãn"
              name="name"
              placeholder="Nhập tên nhãn"
              formik={formik}
              required
            />

            {/* Màu sắc */}
            <WapperField label="Màu sắc">
              <div className="grid grid-cols-8 gap-2">
                {colorOptions.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => formik.setFieldValue('color', color.value)}
                    className={cn('w-8 h-8 rounded-md border-2 transition-all', formik.values.color === color.value
                      ? 'border-gray-800 scale-110'
                      : 'border-gray-200 hover:border-gray-400')}
                    style={{ backgroundColor: color.color }}
                    title={color.label}
                  />
                ))}
              </div>
            </WapperField>

            {/* Loại */}
            <SelectField
              label="Loại"
              name="type"
              placeholder="Chọn loại"
              options={typeOptions}
              formik={formik}
              required
            />

            {/* Phạm vi */}
            <SelectField
              label="Phạm vi"
              name="scope"
              placeholder="Chọn phạm vi"
              options={scopeOptions}
              formik={formik}
              required
            />

            {/* Nhãn mặc định */}
            <SwitchField
              label="Nhãn mặc định"
              name="isAutoAssign"
              formik={formik}
              position="right"
            />

            {/* Tự động gán */}
            <SwitchField
              label="Tự động gán"
              name="hasAutoConditions"
              formik={formik}
              position="right"
            />

            {/* Điều kiện tự động gán */}
            {formik.values.hasAutoConditions && (
              <div>
                <WapperField label="Điều kiện tự động gán">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAddCondition}
                    className="text-xs"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Thêm điều kiện
                  </Button>
                </WapperField>

                <div className="space-y-3">
                  {autoConditions.map((condition, index) => {
                    const key = `${index}`;
                    return (
                      <div key={key} className="grid grid-cols-3 gap-2 p-3 border rounded-lg">
                        <div>
                          <SelectField
                            placeholder="Trường"
                            options={conditionOptions}
                            selected={condition.field}
                            onChangeSelected={value => handleConditionChange(index, 'field', value as string)}
                          />
                        </div>
                        <div>
                          <SelectField
                            placeholder="Phép so sánh"
                            options={operatorOptions}
                            selected={condition.operator}
                            onChangeSelected={value => handleConditionChange(index, 'operator', value as string)}
                          />
                        </div>
                        <div className="flex gap-1">
                          <InputField
                            placeholder="Giá trị"
                            value={condition.value}
                            onChange={e => handleConditionChange(index, 'value', e.target.value)}
                            className="flex-1"
                          />
                          {autoConditions.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => handleRemoveCondition(index)}
                              className="px-2"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </form>
        </DialogBody>

        <DialogFooter className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={!formik.isValid || formik.isSubmitting}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Tạo mới
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateLabelModal;

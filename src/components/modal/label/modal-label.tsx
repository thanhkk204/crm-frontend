/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import type { Tag, TagCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { SelectField } from '@/components/custom-fields/select-field';

import { InputField } from '@/components/custom-fields/text-field/input-field';
import WapperField from '@/components/custom-fields/wapper-field';
// Import custom fields
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import {
  colorOptions,
  conditionOptions,
  operatorOptions,
  scopeOptions,
  typeOptions,
} from '@/configs/options/label';
import {
  useCreateTagMutation,
} from '@/generated/graphql';
import { cn } from '@/utils/cn';
import { useFormik } from 'formik';
import { Plus, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalLabelProps = {
  tag?: Tag;
  reload?: () => void;
} & IModalDefaultProps;

const validateSchemaLabel = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên',
  }),
});

const ModalLabel: FC<ModalLabelProps> = ({ open, onClose, tag, reload }) => {
  const formId = useId();
  const [createTag, { loading }] = useCreateTagMutation();

  const [autoConditions, setAutoConditions] = useState([
    { field: '', operator: '', value: '' },
  ]);

  const formik = useFormik<TagCreateInput>({
    initialValues: {
      name: '',
      color: '',
      // type: TagTypeEnum.LEAD,
      // scope: TagScopeEnum.GLOBAL,
      autoAssign: false,
      isDefault: false,
    },
    validationSchema: toFormikValidationSchema(validateSchemaLabel),
    onSubmit: (values) => {
      const submitData = {
        ...values,
      };
      createTag({
        variables: {
          data: submitData,
          upsert: !!tag,
        },
        onCompleted: () => {
          onClose?.();
          reload?.();
          formik.resetForm();
          setAutoConditions([{ field: '', operator: '', value: '' }]);
        },
      });
    },
  });

  const handleAddCondition = () => {
    setAutoConditions(prev => [
      ...prev,
      { field: '', operator: '', value: '' },
    ]);
  };

  const handleConditionChange = (
    index: number,
    field: string,
    value: string,
  ) => {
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

  useEffect(() => {
    if (tag && open) {
      formik?.setValues({
        autoAssign: !!tag?.autoAssign,
        isDefault: !!tag?.isDefault,
        color: tag?.color ?? '',
        name: tag?.name,
        // type: tag?.type ?? TagTypeEnum.LEAD,
        // scope: tag?.scope ?? TagScopeEnum.GLOBAL,
        id: tag?.id ?? '',
      });
    }
  }, [tag, open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {tag ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            nhãn mới
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            onSubmit={formik.handleSubmit}
            className="space-y-6"
          >
            <InputField
              label="Tên nhãn"
              name="name"
              placeholder="Nhập tên nhãn"
              formik={formik}
              required
            />

            <WapperField label="Màu sắc">
              <div className="grid grid-cols-8 gap-2">
                {colorOptions.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => formik.setFieldValue('color', color.value)}
                    className={cn(
                      'w-8 h-8 rounded-md border-2 transition-all',
                      formik.values.color === color.value
                        ? 'border-gray-800 scale-110'
                        : 'border-gray-200 hover:border-gray-400',
                    )}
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
              hiddenInput
              hiddenClearable
            />

            {/* Phạm vi */}
            <SelectField
              label="Phạm vi"
              name="scope"
              placeholder="Chọn phạm vi"
              options={scopeOptions}
              formik={formik}
              required
              hiddenInput
              hiddenClearable
            />

            {/* Nhãn mặc định */}
            <SwitchField
              label="Nhãn mặc định"
              name="isDefault"
              formik={formik}
              position="right"
            />

            {/* Tự động gán */}
            <SwitchField
              label="Tự động gán"
              name="autoAssign"
              formik={formik}
              position="right"
            />

            {/* Điều kiện tự động gán */}
            {formik.values.autoAssign && (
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
                      <div
                        key={key}
                        className="grid grid-cols-3 gap-2 p-3 border rounded-lg"
                      >
                        <div>
                          <SelectField
                            placeholder="Trường"
                            options={conditionOptions}
                            selected={condition.field}
                            onChangeSelected={value =>
                              handleConditionChange(
                                index,
                                'field',
                                value as string,
                              )}
                          />
                        </div>
                        <div>
                          <SelectField
                            placeholder="Phép so sánh"
                            options={operatorOptions}
                            selected={condition.operator}
                            onChangeSelected={value =>
                              handleConditionChange(
                                index,
                                'operator',
                                value as string,
                              )}
                          />
                        </div>
                        <div className="flex gap-1">
                          <InputField
                            placeholder="Giá trị"
                            value={condition.value}
                            onChange={e =>
                              handleConditionChange(
                                index,
                                'value',
                                e.target.value,
                              )}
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
            form={formId}
            disabled={!formik.isValid || formik.isSubmitting || loading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {tag ? 'Cập nhật' : 'Tạo mới'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalLabel;

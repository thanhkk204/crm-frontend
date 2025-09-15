'use client';

import { useFormik } from 'formik';
import { useCallback, useEffect } from 'react';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import {
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { Button } from '../shadcn-ui/button';

type GivePermissionDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (values: GivePermissionValues) => void;
  loading?: boolean;
  employee: any;
};

export type GivePermissionValues = {
  employeeId: string;
  password: string;
};

const validationSchema = z.object({
  employeeId: z.string({
    required_error: 'Employee ID là bắt buộc',
  }),
  password: z.string({
    required_error: 'Mật khẩu là bắt buộc',
  }),
});

const GivePermissionDialog = ({
  open,
  onOpenChange,
  onSubmit,
  loading = false,
  employee,
}: GivePermissionDialogProps) => {
  const getEmptyValues = useCallback(
    (): GivePermissionValues => ({
      employeeId: employee?.id,
      password: '',
    }),
    [employee],
  );

  const handleClose = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  const formik = useFormik<GivePermissionValues>({
    initialValues: getEmptyValues(),
    validationSchema: toFormikValidationSchema(validationSchema),
    onSubmit: (values, { resetForm }) => {
      try {
        onSubmit?.(values);
        resetForm();
        handleClose();
      } catch (error) {
        console.error('Form submission error:', error);
      }
    },
    enableReinitialize: true,
  });

  // Reset form khi đóng dialog
  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        formik.resetForm({
          values: getEmptyValues(),
        });
      }, 100);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Cấp quyền nhân viên
          </DialogTitle>
          <DialogDescription>
            Nhập Employee mật khẩu
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 gap-4">
            <InputField
              name="employeeId"
              label="Employee ID"
              placeholder="Nhập Employee ID"
              formik={formik}
              required
            />

            <InputField
              name="password"
              label="Mật khẩu"
              type="password"
              placeholder="••••••••"
              formik={formik}
              required
            />
          </form>
        </DialogBody>

        <DialogFooter className="flex justify-end gap-3 border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={loading}
            className="px-6"
          >
            Hủy
          </Button>
          <Button
            type="submit"
            onClick={() => formik.handleSubmit()}
            disabled={loading || !formik.isValid}
            className="bg-blue-600 hover:bg-blue-700 px-6"
          >
            {loading ? 'Đang cấp quyền...' : 'Cấp quyền'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default GivePermissionDialog;

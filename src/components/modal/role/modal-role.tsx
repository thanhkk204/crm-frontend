'use client';
import type { CreateRoleInput, Role } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useCreateOneRoleMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback, useId } from 'react';
import { toast } from 'sonner';

type ModalRoleProps = {
  role?: Role;
} & IModalDefaultProps;

// const actionRecord = [
//   {
//     key: '',
//     label: '',
//   },

//   {
//     key: '',
//     label: '',
//   },

//   {
//     key: '',
//     label: '',
//   },

//   {
//     key: '',
//     label: '',
//   },
// ];

const ModalRole: FC<ModalRoleProps> = ({ open, onClose }) => {
  const formId = useId();
  const [createOneRole, { loading: loadingRole }] = useCreateOneRoleMutation();
  const { objectItems } = useObjectItemsProvider();
  const isLoading = loadingRole;

  const formik = useFormik<CreateRoleInput>({
    initialValues: {
      label: '',
    },
    onSubmit: (values, {
      resetForm,
    }) => {
      createOneRole({
        refetchQueries: ['GetRoles'],
        variables: {
          createRoleInput: values,
        },
        onCompleted: () => {
          resetForm();
          onClose?.();
          toast.success('Thêm mới vai trò thành công');
        },
      });
    },
  });

  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tạo vai trò mới</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="space-y-4"
            onSubmit={formik.handleSubmit}
          >
            <InputField
              name="label"
              required
              label="Tên vai trò"
              placeholder="Nhập tên vai trò"
              formik={formik}
            />

            <TextAreaField
              name="description"
              label="Mô tả"
              placeholder="Mô tả vai trò và trách nhiệm"
              rows={3}
              formik={formik}
            />

            {/* Department Permissions */}
            {/* <div className="space-y-7">
              <WapperField label="Phòng ban áp dụng">
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <CheckboxField
                    name="dept-kinh-doanh"
                    label="Phòng kinh doanh"
                  />
                  <CheckboxField
                    name="dept-marketing"
                    label="Phòng Marketing"
                  />
                  <CheckboxField name="dept-nhan-su" label="Phòng Nhân sự" />
                  <CheckboxField
                    name="dept-cong-nghe"
                    label="Phòng Công nghệ"
                  />
                </div>
              </WapperField>

              <WapperField label="Nhóm áp dụng">
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <CheckboxField name="team-sales-a" label="Sales Team A" />
                  <CheckboxField name="team-sales-b" label="Sales Team B" />
                  <CheckboxField name="team-marketing" label="Phòng Nhân sự" />
                  <CheckboxField name="dept-cong-nghe" label="Marketing Team" />
                </div>
              </WapperField>
            </div> */}

            <WapperField label="Phân quyền" classWapper="!mt-8">
              <div className="grid grid-cols-2 gap-4">
                {objectItems?.map((object) => {
                  return (
                    <div key={object?.id} className="border p-3 rounded-md space-y-5">
                      <WapperField
                        label={object?.labelPlural}
                        classWapper="space-y-3"
                      >
                        <div className="grid grid-cols-2 gap-4">
                          <CheckboxField name="leads-create" label="Tạo mới" />
                          <CheckboxField name="leads-edit" label="Chỉnh sửa" />
                          <CheckboxField name="leads-delete" label="Xóa" />
                          <CheckboxField name="leads-export" label="Xuất dữ liệu" />
                        </div>
                      </WapperField>
                    </div>
                  );
                })}
              </div>

            </WapperField>
          </form>
        </DialogBody>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={handleClose}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            form={formId}
            disabled={isLoading}
          >
            Tạo vai trò
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalRole;

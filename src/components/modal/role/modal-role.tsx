'use client';
import type { CreateRoleInput, ObjectPermission, Role } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import IconWapper from '@/components/design/icon-wapper';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import IconMapping from '@/components/ui/icon-mapping';
import { useCreateOneRoleMutation } from '@/generated/graphql';
import { isWorkflowRelatedObjectMetadata } from '@/hooks/object-metadata/is-workflow-related-object-metadata';
import { useFilteredObjectMetadataItems } from '@/hooks/object-metadata/use-filtered-object-metadata-items';
import { Icon123 } from '@tabler/icons-react';
import { useFormik } from 'formik';
import { useCallback, useId, useMemo, useState } from 'react';
import { toast } from 'sonner';

type ModalRoleProps = {
  role?: Role;
} & IModalDefaultProps;

const actionRecords = [
  {
    key: 'canReadObjectRecords',
    label: 'Xem hồ sơ',
  },

  {
    key: 'canUpdateObjectRecords',
    label: 'Chỉnh sửa hồ sơ',
  },

  {
    key: 'canSoftDeleteObjectRecords',
    label: 'Xóa hồ sơ',
  },

  {
    key: 'canDestroyObjectRecords',
    label: 'Hủy hồ sơ',
  },
];

const ModalRole: FC<ModalRoleProps> = ({ open, onClose }) => {
  const formId = useId();
  const [objectPermissions, setObjectPermissions] = useState(() => new Map());
  const [createOneRole, { loading: loadingRole }] = useCreateOneRoleMutation();
  const { alphaSortedActiveNonSystemObjectMetadataItems: objectMetadataItems } = useFilteredObjectMetadataItems();
  const isLoading = loadingRole;

  const filteredObjectMetadataItems = useMemo(
    () =>
      objectMetadataItems.filter(
        objectMetadataItem =>
          !isWorkflowRelatedObjectMetadata(objectMetadataItem.nameSingular),
      ),
    [objectMetadataItems],
  );

  const formik = useFormik<CreateRoleInput & { objectPermissions?: ObjectPermission[] }>({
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

  const handleChangePermission = useCallback((objectMetadataId: string, key: string, value: any) => {
    if (objectPermissions.has(objectMetadataId)) {
      const current = objectPermissions.get(objectMetadataId);
      objectPermissions.set(objectMetadataId, { ...current, [key]: value });
    } else {
      objectPermissions.set(objectMetadataId, {
        [key]: value,
      });
    }
    setObjectPermissions(() => new Map(objectPermissions));
  }, [objectPermissions]);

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

            <WapperField label="Phân quyền" classWapper="!mt-8">
              <div className="grid grid-cols-2 gap-4">
                {filteredObjectMetadataItems?.map((object) => {
                  const nameSingular = object?.nameSingular;
                  const currentPermission = objectPermissions?.get(object?.id);
                  return (
                    <div key={object?.id} className="border rounded-md">
                      <div className="flex items-center justify-between border-b p-3">
                        <div className="flex items-center gap-2 text-gray-500">
                          <IconWapper rounded="lg">
                            <IconMapping
                              size={18}
                              icon={object?.icon as any}
                            >
                              <Icon123 size={18} />
                            </IconMapping>
                          </IconWapper>
                          <Label
                            htmlFor={nameSingular}
                            className="text-sm font-medium"
                          >
                            {object?.labelPlural}
                          </Label>
                        </div>

                        <Label
                          className="p-1 bg-gray-100 rounded hover:bg-blue-100 transition-all duration-100 cursor-pointer"
                        >
                          <CheckboxField
                            name={nameSingular}
                            label="Tất cả"
                            position="left"
                            color="green"
                          />
                        </Label>
                      </div>
                      <div className="grid grid-cols-2 gap-2 p-3">
                        {actionRecords?.map((action) => {
                          const key = action?.key as keyof ObjectPermission;
                          const value = currentPermission ? currentPermission[key] : false;
                          const actionKey = `${nameSingular}${key}`;
                          return (
                            <Label
                              key={actionKey}
                              htmlFor={actionKey}
                              className="p-2 bg-gray-100 rounded hover:bg-blue-100 transition-all duration-100 cursor-pointer"
                            >
                              <CheckboxField
                                name={actionKey}
                                label={action?.label}
                                checked={!!value}
                                onClick={() => handleChangePermission(object?.id, key, !value)}
                              />
                            </Label>
                          );
                        })}
                      </div>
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

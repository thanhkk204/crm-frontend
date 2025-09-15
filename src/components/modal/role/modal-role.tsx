/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
'use client';
import type { CreateRoleInput, ObjectPermission, Role } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import IconWapper from '@/components/design/icon-wapper';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogControl,

  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import IconMapping from '@/components/ui/icon-mapping';
import { useCreateOneRoleMutation, useUpdateOneRoleMutation, useUpsertObjectPermissionsMutation } from '@/generated/graphql';
import { isWorkflowRelatedObjectMetadata } from '@/hooks/object-metadata/is-workflow-related-object-metadata';
import { useFilteredObjectMetadataItems } from '@/hooks/object-metadata/use-filtered-object-metadata-items';
import { Icon123 } from '@tabler/icons-react';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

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

const validationSchemaRole = z.object({
  label: z.string({
    required_error: 'Vui lòng nhập tên vai trò',
  }),
});

const ModalRole: FC<ModalRoleProps> = ({ open, onClose, role }) => {
  const formId = useId();
  const isEdit = !!role?.id;
  const [objectPermissions, setObjectPermissions] = useState(() => new Map());
  const [createOneRole, { loading: loadingCreateRole }] = useCreateOneRoleMutation();
  const [updateOneRole, { loading: loadingUpdateRole }] = useUpdateOneRoleMutation();
  const [upsertSettingPermissions] = useUpsertObjectPermissionsMutation();
  const { alphaSortedActiveNonSystemObjectMetadataItems: objectMetadataItems } = useFilteredObjectMetadataItems();
  const isLoading = loadingCreateRole || loadingUpdateRole;

  const filteredObjectMetadataItems = useMemo(
    () =>
      objectMetadataItems.filter(
        objectMetadataItem =>
          !isWorkflowRelatedObjectMetadata(objectMetadataItem.nameSingular),
      ),
    [objectMetadataItems],
  );

  const handleClose = useCallback(() => {
    onClose?.();
    setObjectPermissions(new Map());
  }, [onClose]);

  const callBackCompleted = useCallback((roleId: string, resetForm?: () => void) => {
    resetForm?.();
    handleClose();
    toast.success(isEdit ? 'Chỉnh sửa vai trò thành công' : 'Thêm mới vai trò thành công');
    if (roleId) {
      upsertSettingPermissions({
        refetchQueries: ['GetRoles'],
        variables: {
          upsertObjectPermissionsInput: {
            roleId,
            objectPermissions: objectPermissions?.values()?.toArray(),
          },
        },
      });
    }
  }, [isEdit, handleClose, upsertSettingPermissions, objectPermissions]);

  const formik = useFormik<CreateRoleInput & { objectPermissions?: ObjectPermission[] }>({
    initialValues: {
      label: '',
    },
    validationSchema: toFormikValidationSchema(validationSchemaRole),
    onSubmit: (values, {
      resetForm,
    }) => {
      if (role) {
        updateOneRole({
          variables: {
            updateRoleInput: {
              id: role?.id,
              update: values,
            },
          },
          onCompleted: (data) => {
            callBackCompleted(data?.updateOneRole?.id, resetForm);
          },
        });
        return;
      }

      createOneRole({
        variables: {
          createRoleInput: values,
        },
        onCompleted: (data) => {
          callBackCompleted(data?.createOneRole?.id, resetForm);
        },
      });
    },
  });

  const handleCheckAll = useCallback((objectMetadataId: string, isAll: boolean) => {
    const values = actionRecords?.reduce((total, { key }) => {
      return {
        ...total,
        [key]: !isAll,
      };
    }, {});
    objectPermissions.set(objectMetadataId, { objectMetadataId, ...values });
    setObjectPermissions(() => new Map(objectPermissions));
  }, [objectPermissions]);

  const handleChangePermission = useCallback((objectMetadataId: string, key: string, value: any) => {
    if (objectPermissions.has(objectMetadataId)) {
      const current = objectPermissions.get(objectMetadataId);
      objectPermissions.set(objectMetadataId, { ...current, [key]: value });
    } else {
      objectPermissions.set(objectMetadataId, {
        [key]: value,
        objectMetadataId,
      });
    }
    setObjectPermissions(() => new Map(objectPermissions));
  }, [objectPermissions]);

  useEffect(() => {
    if (role && open) {
      formik?.setValues({
        label: role?.label ?? '',
        canDestroyAllObjectRecords: role?.canDestroyAllObjectRecords ?? false,
        canReadAllObjectRecords: role?.canReadAllObjectRecords ?? false,
        canSoftDeleteAllObjectRecords: role?.canSoftDeleteAllObjectRecords ?? false,
        canUpdateAllObjectRecords: role?.canUpdateAllObjectRecords ?? false,
        canUpdateAllSettings: role?.canUpdateAllSettings ?? false,
        description: role?.description ?? '',
      });

      const mapObjectPermissions = (role?.objectPermissions ?? [])?.reduce((mapObject, { __typename, ...object }) => {
        mapObject.set(object?.objectMetadataId, object);
        return mapObject;
      }, new Map());
      setObjectPermissions(mapObjectPermissions);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, open]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            vai trò mới
          </DialogTitle>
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
                  const checkedCount = actionRecords?.filter(item => currentPermission?.[item.key]).length || 0;
                  const total = actionRecords?.length || 0;
                  const isAll = checkedCount === total;
                  const isIndeterminate = checkedCount > 0 && checkedCount < total;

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
                            checked={isAll}
                            label="Tất cả"
                            position="left"
                            color="green"
                            isIndeterminate={isIndeterminate}
                            onClick={() => handleCheckAll(object?.id, isAll)}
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

        <DialogControl
          formId={formId}
          handleClose={handleClose}
          isLoading={isLoading}
          isUpdateText={isEdit}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ModalRole;

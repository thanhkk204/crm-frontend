/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable ts/no-use-before-define */
'use client';
import type { Province, ProvinceCreateInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useCreateProvinceMutation,
  useDeleteProvinceMutation,
  useFindManyProvincesQuery,
  useUpdateProvinceMutation,
} from '@/generated/graphql';
import { useFormik } from 'formik';
import { useCallback, useId, useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalProvinceManagementProps = IModalDefaultProps;

const validateProvinceSchema = z.object({
  name: z.string().min(1, 'Tên tỉnh/thành phố không được để trống'),
  code: z.string().min(1, 'Mã tỉnh/thành phố không được để trống'),
});

const ModalProvinceManagement: FC<ModalProvinceManagementProps> = ({
  open,
  onClose,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProvince, setEditingProvince] = useState<Province | null>(null);
  const formId = useId();
  const { showConfirmModal } = useConfirmModal();

  // GraphQL hooks
  const {
    data: dataProvince,
    loading: loadingProvinces,
    refetch,
  } = useFindManyProvincesQuery({
    variables: { filter: {} },
  });

  const [createProvince, { loading: loadingCreate }]
    = useCreateProvinceMutation({
      onCompleted: () => {
        toast.success('Thêm tỉnh/thành phố thành công');
        setShowAddForm(false);
        formik.resetForm();
        refetch();
      },
      onError: (error) => {
        toast.error(`Lỗi khi thêm tỉnh/thành phố: ${error.message}`);
      },
    });

  const [updateProvince, { loading: loadingUpdate }]
    = useUpdateProvinceMutation({
      onCompleted: () => {
        toast.success('Cập nhật tỉnh/thành phố thành công');
        setShowAddForm(false);
        setEditingProvince(null);
        formik.resetForm();
        refetch();
      },
      onError: (error) => {
        toast.error(`Lỗi khi cập nhật tỉnh/thành phố: ${error.message}`);
      },
    });

  const [deleteProvince, { loading: loadingDelete }]
    = useDeleteProvinceMutation({
      onCompleted: () => {
        toast.success('Xóa tỉnh/thành phố thành công');
        refetch();
      },
      onError: (error) => {
        toast.error(`Lỗi khi xóa tỉnh/thành phố: ${error.message}`);
      },
    });

  const isLoading = loadingCreate || loadingDelete || loadingUpdate;

  // Form handling
  const formik = useFormik<ProvinceCreateInput>({
    initialValues: {
      name: '',
      code: '',
    },
    validationSchema: toFormikValidationSchema(validateProvinceSchema),
    onSubmit: async (values) => {
      try {
        if (editingProvince) {
          await updateProvince({
            variables: {
              updateProvinceId: editingProvince.id,
              data: values,
            },
          });
        } else {
          await createProvince({
            variables: {
              data: values,
            },
          });
        }
      } catch (error) {
        console.error('Error submitting province:', error);
      }
    },
  });

  const handleAddNew = useCallback(() => {
    setShowAddForm(true);
    setEditingProvince(null);
    formik.resetForm();
  }, []);

  const handleEdit = useCallback((province: Province) => {
    setShowAddForm(true);
    setEditingProvince(province);
    formik.setValues({
      name: province.name,
      code: province.code,
    });
  }, []);

  // Event handlers
  const handleClose = useCallback(() => {
    onClose?.();
    setShowAddForm(false);
    setEditingProvince(null);
    formik.resetForm();
  }, [onClose]);

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        title: 'Xác nhận xóa',
        body: 'Bạn có chắc chắn muốn xóa tỉnh/thành phố này?',
        onSubmit: (stopFetching) => {
          deleteProvince({
            variables: {
              deleteProvinceId: id,
            },
            onCompleted: () => {
              stopFetching();
              refetch(); // Explicitly refetch after delete
            },
          });
        },
      });
    },
    [showConfirmModal, deleteProvince, refetch],
  );

  const handleCancelForm = useCallback(() => {
    setShowAddForm(false);
    setEditingProvince(null);
    formik.resetForm();
  }, []);

  // Table columns configuration
  const columns = [
    {
      name: 'TÊN TỈNH/THÀNH PHỐ',
      key: 'node.name',
      renderCell: ({ row: { node } }: any) => <span>{node?.name || '-'}</span>,
    },
    {
      name: 'MÃ',
      key: 'node.code',
      renderCell: ({ row: { node } }: any) => <span>{node?.code || '-'}</span>,
    },
    {
      name: 'HÀNH ĐỘNG',
      key: 'actions',
      width: 120,
      renderCell: ({ row: { node } }: any) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(node)}
            disabled={isLoading}
          >
            Sửa
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(node.id)}
            disabled={isLoading}
          >
            Xóa
          </Button>
        </div>
      ),
    },
  ];

  const provinces = dataProvince?.provinces?.edges || [];

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent size="4xl">
        <DialogHeader>
          <DialogTitle>Quản lý Tỉnh/Thành phố</DialogTitle>
        </DialogHeader>

        <DialogBody className="space-y-4">
          {/* Add New Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleAddNew}
              disabled={showAddForm}
              className="mb-3 button-blue"
            >
              Thêm mới tỉnh/thành phố
            </Button>
          </div>

          {/* Add/Edit Form */}
          {showAddForm && (
            <div className="border rounded-lg p-4 bg-gray-50 mb-4">
              <h3 className="text-lg font-medium mb-4">
                {editingProvince ? 'Chỉnh sửa' : 'Thêm mới'}
                {' '}
                tỉnh/thành phố
              </h3>
              <form
                id={formId}
                className="grid grid-cols-2 gap-4"
                onSubmit={formik.handleSubmit}
              >
                <InputField
                  name="name"
                  placeholder="Nhập tên tỉnh/thành phố"
                  label="Tên tỉnh/thành phố"
                  formik={formik}
                  required
                />
                <InputField
                  name="code"
                  placeholder="Nhập mã tỉnh/thành phố"
                  label="Mã tỉnh/thành phố"
                  formik={formik}
                  required
                />
              </form>
              <div className="flex gap-2 mt-4">
                <Button
                  type="submit"
                  form={formId}
                  disabled={isLoading}
                  className="button-blue"
                >
                  {editingProvince ? 'Cập nhật' : 'Thêm mới'}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancelForm}
                  disabled={isLoading}
                >
                  Hủy
                </Button>
              </div>
            </div>
          )}

          {/* Provinces Table */}
          <div className="border rounded-lg">
            <ReactTableGridCustom
              data={provinces}
              columns={columns}
              hiddenPagination
              fetching={loadingProvinces}
              rowKeyGetter={(row: any) => row?.node?.id}
            />
          </div>
        </DialogBody>

        <DialogControl
          handleClose={handleClose}
          isLoading={false}
          hiddenSubmit
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalProvinceManagement;

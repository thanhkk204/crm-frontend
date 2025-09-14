'use client';
import type { FC } from 'react';
import type { CreateProductReq, Product } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { useFormik } from 'formik';
import { useEffect, useId } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import {
  useCreateOneProductMutation,
  useUpdateProductMutation,
} from '@/generated/graphql';

type ModalProductsProps = IModalDefaultProps & {
  product?: Product;
  handleRefetch?: () => void;
};

const productValidationSchema = z.object({
  name: z.string({
    required_error: 'Tên sản phẩm không được để trống',
  }),
  sku: z.string({
    required_error: 'Mã sản phẩm không được để trống',
  }),
});

const ModalProducts: FC<ModalProductsProps> = ({
  open,
  onClose,
  product,
  handleRefetch,
}) => {
  const formId = useId();
  const [createOneProduct, { loading: loadingCreate }]
    = useCreateOneProductMutation();
  const [updateProduct, { loading: loadingUpdate }]
    = useUpdateProductMutation();
  const isLoading = loadingCreate || loadingUpdate;
  const isEdit = !!product?.id;

  const formik = useFormik<CreateProductReq>({
    initialValues: {
      name: '',
      price: 0,
      description: '',
      category: '',
      sku: '',
    },
    onSubmit: (values, { resetForm }) => {
      if (product) {
        updateProduct({
          variables: {
            updateProductId: product.id,
            data: { ...values, price: Number(values?.price ?? 0) },
          },
          onCompleted: () => {
            toast.success('Cập nhật sản phẩm thành công');
            handleRefetch?.();
            onClose?.();
            resetForm();
          },
        });
        return;
      }
      createOneProduct({
        variables: {
          createOneProductArgs: {
            ...values,
            price: Number(values?.price ?? 0),
          },
        },
        onCompleted: () => {
          toast.success('Thêm mới sản phẩm thành công');
          handleRefetch?.();
          onClose?.();
          resetForm();
        },
      });
    },
    validationSchema: toFormikValidationSchema(productValidationSchema),
  });

  useEffect(() => {
    if (product && open) {
      formik.setValues({
        name: product.name ?? '',
        price: product.price ?? 0,
        description: product.description ?? '',
        category: product.category ?? '',
        sku: product.sku ?? '',
        imageUrl: product.imageUrl ?? '',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product, open]);

  const handleClose = () => {
    onClose?.();
    formik?.resetForm();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent forceMount>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            sản phẩm
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="grid grid-cols-2 gap-4"
            onSubmit={formik.handleSubmit}
          >
            <InputField
              name="sku"
              label="Mã sản phẩm"
              placeholder="Nhập mã sản phẩm"
              required
              formik={formik}
            />

            <InputField
              name="name"
              label="Tên sản phẩm"
              placeholder="Nhập tên sản phẩm"
              required
              formik={formik}
            />

            <InputField
              name="imageUrl"
              label="Link hình ảnh sản phẩm"
              placeholder="Nhập link hình ảnh sản phẩm"
              formik={formik}
            />

            <InputField
              name="category"
              label="Danh mục sản phẩm"
              placeholder="Nhập danh mục sản phẩm"
              formik={formik}
            />

            <InputField
              name="price"
              label="Giá"
              placeholder="0"
              classWapper="col-span-2"
              formik={formik}
            />

            <TextAreaField
              name="description"
              label="Mô tả sản phẩm"
              placeholder="Nhập mô tả sản phẩm"
              classWapper="col-span-2"
              formik={formik}
            />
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

export default ModalProducts;

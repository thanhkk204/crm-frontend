'use client';
import type { Product } from '@/generated/graphql';
import ModalConfirm from '@/components/modal/confirm/modal-confirm';
import ModalProducts from '@/components/modal/products/modal-products';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Paper } from '@/components/ui/paper';
import { columnTableProducts } from '@/configs/columns/products';
import { use_FindManyProductQuery, useDeleteProductMutation } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { useMemo } from 'react';
import { toast } from 'sonner';

const ProductsPage = () => {
  const { handleForm, isOpen, onClose, values } = useInitModal<Product | undefined>(undefined);
  const { handleForm: handleDelete, isOpen: isOpenDelete, onClose: onCloseDelete, values: productId } = useInitModal<string>('');
  const [deleteProduct] = useDeleteProductMutation();

  const { data, loading, refetch } = use_FindManyProductQuery({
    variables: {
      productFilterInput: {},
    },
  });
  const newColumnsTableProducts = useMemo(() => columnTableProducts({ handleForm, handleDelete }), [handleForm, handleDelete]);

  return (
    <Paper className="space-y-5">
      <div className="flex items-center gap-2 justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          Danh sách sản phẩm
        </h2>
        <div className="flex items-center gap-3">
          <Button onClick={() => handleForm(undefined)}>Thêm mới sản phẩm</Button>
        </div>
      </div>

      <ReactTableGridCustom
        fetching={loading}
        columns={newColumnsTableProducts}
        data={(data?._findManyProduct ?? []) as Product[]}
        total={(data?._findManyProduct?.length ?? 0)}
      />

      <ModalProducts
        open={isOpen}
        onClose={onClose}
        product={values}
        handleRefetch={refetch}
      />

      <ModalConfirm
        open={isOpenDelete}
        onClose={onCloseDelete}
        onSubmit={(stop) => {
          deleteProduct({
            variables: {
              deleteProductId: productId,
            },
            onCompleted: () => {
              toast.success('Xoá sản phẩm thành công');
              stop();
              refetch();
            },
          });
        }}
      />
    </Paper>
  );
};

export default ProductsPage;

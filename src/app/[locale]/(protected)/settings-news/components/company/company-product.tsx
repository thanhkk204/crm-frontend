'use client';
import type { Product } from '@/generated/graphql';
import { CardProduct } from '@/components/core-ui/card-product';
import EmtyCard from '@/components/core-ui/emty-card';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalAddPackage from '@/components/modal/packages/modal-add-package';
import ModalProducts from '@/components/modal/products/modal-products';
import { Button } from '@/components/shadcn-ui/button';
import RenderLoopChildren from '@/components/ui/render-loop-chilren';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useDeleteProductMutation,
  useFindManyProductQuery,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { IconDownload, IconPlus } from '@tabler/icons-react';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';

const CompanyProduct = () => {
  const [deleteProduct] = useDeleteProductMutation();
  const { showConfirmModal } = useConfirmModal();
  const { handleForm, isOpen, onClose, values } = useInitModal<
    Product | undefined
  >(undefined);
  const [isAddPackageModalOpen, setIsAddPackageModalOpen] = useState(false);

  const handleOpenAddPackageModal = () => {
    setIsAddPackageModalOpen(true);
  };

  const handleCloseAddPackageModal = () => {
    setIsAddPackageModalOpen(false);
  };

  const { data, refetch, loading } = useFindManyProductQuery({
    variables: {
      productFilterInput: {},
    },
  });

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit(stopFetching) {
          deleteProduct({
            variables: {
              deleteProductId: id,
            },
            onCompleted: () => {
              toast.success('Xóa sản phẩm thành công');
              stopFetching();
              refetch();
            },
          });
        },
      });
    },
    [deleteProduct, showConfirmModal, refetch],
  );

  return (
    <>
      <TitleWithDescription
        title="Quản lý sản phẩm"
        description="Quản lý danh mục sản phẩm và dịch vụ"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-base"
      >
        <div className="flex items-center gap-5">
          <Button variant="outline">
            <IconDownload size={16} />
            Xuất danh sách
          </Button>

          <Button onClick={() => handleForm(undefined)} className="button-blue">
            <IconPlus size={16} />
            Thêm sản phẩm
          </Button>

          <Button onClick={handleOpenAddPackageModal} className="button-blue">
            <IconPlus size={16} />
            Thêm gói
          </Button>
        </div>
      </TitleWithDescription>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <RenderLoopChildren
            loading={loading}
            renderLoading={<CardProduct isSkeleton />}
          >
            {data?._findManyProduct?.map((product) => {
              return (
                <CardProduct
                  key={product?.id}
                  name={product?.name}
                  description={product?.description ?? ''}
                  price={(product?.price ?? 0)?.toString()}
                  category={product?.category ?? ''}
                  status={{
                    color: 'green',
                    label: 'Active',
                  }}
                  onDeleteAction={() => handleDelete(product?.id)}
                  onEditAction={() => handleForm(product as Product)}
                />
              );
            })}
          </RenderLoopChildren>
        </div>
        {(data?._findManyProduct ?? [])?.length <= 0 && !loading && (
          <EmtyCard className="bg-white border shadow-sm" />
        )}
      </div>

      <ModalProducts
        open={isOpen}
        onClose={onClose}
        product={values}
        handleRefetch={refetch}
      />
      <ModalAddPackage
        open={isAddPackageModalOpen}
        onClose={handleCloseAddPackageModal}
      />
    </>
  );
};

export default CompanyProduct;

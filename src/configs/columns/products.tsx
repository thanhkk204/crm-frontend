'use client';
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { Product } from '@/generated/graphql';
import type { ColumnTableProduct } from '@/types/columns';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionWapper from '@/components/table-actions/action-wapper';
import ImageCustom from '@/components/ui/image-custom';
import { SelectorWithIcon } from '@/components/ui/selector';
import {
  renderFormatNumberColumns,
  renderSliceColumns,
  tableColumnAction,
} from './default';

export const columnTableProducts = ({
  handleDelete,
  handleForm,
}: ColumnTableProduct): TColumnsTable<Product> => {
  return [
    { name: 'Mã sản phẩm', key: 'sku' },
    {
      name: 'Tên sản phẩm',
      key: 'name',
      renderCell: ({ row: { imageUrl, name } }) => (
        <SelectorWithIcon
          icon={(
            <ImageCustom
              width={30}
              height={30}
              src={imageUrl ?? ''}
              alt={name ?? ''}
              className="w-10 h-10 object-cover"
            />
          )}
          title={name ?? ''}
        />
      ),
    },
    ...renderSliceColumns<Product>({
      name: 'Mô tả',
      key: 'description',
    }),
    ...renderFormatNumberColumns<Product>({
      name: 'Giá bán',
      key: 'price',
    }),
    ...renderSliceColumns<Product>({
      name: 'Danh mục',
      key: 'category',
    }),
    ...tableColumnAction<Product>({
      renderCell: ({ row: { id, ...product } }) => {
        return (
          <ActionWapper>
            <ActionEdit values={{ ...product, id }} onClick={handleForm} />
            <ActionDelete values={id} onClick={handleDelete} />
          </ActionWapper>
        );
      },
    }),
  ];
};

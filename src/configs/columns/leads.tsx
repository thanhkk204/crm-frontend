import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { Lead } from '@/generated/graphql';
import type { IConfigTableDefault } from '@/types/columns';
import TitleWithDescription from '@/components/design/title-with-description';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionWapper from '@/components/table-actions/action-wapper';
import { joinFullName } from '@/utils/functions';
import { renderSliceColumns } from './default';

export const columnTableLeads = ({
  handleDelete,
  handleForm,
}: IConfigTableDefault<Lead | undefined>): TColumnsTable<any> => {
  return [
    {
      name: 'KHÁCH HÀNG',
      key: 'customer',
      renderCell: ({ row: { node: { firstName, lastName, jobTitle } } }) => {
        return (
          <TitleWithDescription
            title={joinFullName({ name: { firstName: firstName ?? '', lastName: lastName ?? '' } })}
            description={jobTitle || ''}
            classNameTitle="text-sm"
            classNameHeader="[&>p]:text-xs"
          />
        );
      },
    },
    {
      name: 'LIÊN HỆ',
      key: 'contact',
      renderCell: ({ row: { node: { phone, emails } } }) => {
        return (
          <TitleWithDescription
            title={phone || ''}
            description={emails?.[0] || ''}
            classNameTitle="text-sm"
            classNameHeader="[&>p]:text-xs"
          />
        );
      },
    },
    ...renderSliceColumns<Lead>({
      name: 'KHU VỰC',
      key: 'city',
    }),
    { name: 'SẢN PHẨM/DỊCH VỤ', key: 'product' },
    { name: 'NGUỒN', key: 'source' },
    {
      name: 'GIÁ TRỊ DỰ KIẾN',
      key: 'expectedValue',
      renderCell: ({ row: { node: { expectedValue } } }) => (
        <span>
          {expectedValue?.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}
        </span>
      ),
    },
    { name: 'TRẠNG THÁI', key: 'status' },
    { name: 'GIAI ĐOẠN', key: 'stage' },
    { name: 'PHÂN CÔNG', key: 'assignee' },
    {
      name: 'HÀNH ĐỘNG',
      key: 'actions',
      width: 150,
      renderCell: ({ row: { node } }) => {
        return (
          <ActionWapper>
            <ActionEdit values={node} onClick={handleForm} />
            <ActionDelete values={node.id as string} onClick={handleDelete} />
          </ActionWapper>
        );
      },
    },
  ];
};

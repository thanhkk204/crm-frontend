import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnTableLeads } from '@/types/columns/sales-activities';
import { tableColumnFields } from './default';

export const columnTableLeads = ({
  fields,
  objectMetadataItem,
}: IColumnTableLeads): TColumnsTable<any> => [
  ...tableColumnFields<any>({ fields, objectMetadataItem }),

  // {
  //   name: 'KHÁCH HÀNG',
  //   key: 'customer',
  //   renderCell: ({ row: { node: { firstName, lastName, jobTitle } } }) => {
  //     return (
  //       <TitleWithDescription
  //         title={joinFullName({ name: { firstName: firstName ?? '', lastName: lastName ?? '' } })}
  //         description={jobTitle || ''}
  //         classNameTitle="text-sm"
  //         classNameHeader="[&>p]:text-xs"
  //       />
  //     );
  //   },
  // },
  // {
  //   name: 'LIÊN HỆ',
  //   key: 'contact',
  //   renderCell: ({ row: { node: { phone, emails } } }) => {
  //     return (
  //       <TitleWithDescription
  //         title={phone || ''}
  //         description={emails || ''}
  //         classNameTitle="text-sm"
  //         classNameHeader="[&>p]:text-xs"
  //       />
  //     );
  //   },
  // },
  // ...renderSliceColumns<any>({
  //   name: 'KHU VỰC',
  //   key: 'node.city',
  //   renderCell: ({ row: { node: { city } } }) => {
  //     const current = optionsCityLead?.find(item => item.value === city);
  //     return current?.label ?? '-';
  //   },
  // }),
  // { name: 'SẢN PHẨM/DỊCH VỤ', key: 'product' },
  // { name: 'NGUỒN', key: 'source' },
  // {
  //   name: 'GIÁ TRỊ DỰ KIẾN',
  //   key: 'expectedValue',
  //   renderCell: ({ row: { node: { expectedValue } } }) => (
  //     <span>
  //       {expectedValue?.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}
  //     </span>
  //   ),
  // },
  // { name: 'TRẠNG THÁI', key: 'status' },
  // { name: 'GIAI ĐOẠN', key: 'stage' },
  // { name: 'PHÂN CÔNG', key: 'assignee' },
  // {
  //   name: 'HÀNH ĐỘNG',
  //   key: 'actions',
  //   renderCell: ({ row: { node } }) => {
  //     return (
  //       <ActionWapper>
  //         <ActionEdit values={node} onClick={handleForm} />
  //         <ActionDelete values={node.id as string} onClick={handleDelete} />
  //       </ActionWapper>
  //     );
  //   },
  // },
];

import type { ReactNode } from 'react';
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { Lead } from '@/generated/graphql';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import TitleWithDescription from '@/components/design/title-with-description';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionDownload from '@/components/table-actions/action-download';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionEye from '@/components/table-actions/action-eye';
import ActionUserConversion from '@/components/table-actions/action-user-conversion';
import ActionWapper from '@/components/table-actions/action-wapper';
import { LeadStatusEnum } from '@/generated/graphql';
import { formatDate } from '@/utils/date/date';
import { joinFullName, numberMoneyVND } from '@/utils/functions';
import {
  optionSourceLead,
  optionsPriorityLead,
  optionsStatusLead,
  optionsTagsLead,
} from '../options/lead';

export const columnTableLeads = ({
  handleDelete,
  handleForm,
  handleFormConversion,
  handleFormDetail,
  handleExportLead,
}: IColumnSalesActivities): TColumnsTable<{ node: Lead }> => {
  return [
    {
      name: 'Khách hàng',
      key: 'customer',
      renderCell: ({
        row: {
          node: { name, jobTitle },
        },
      }) => (
        <TitleWithDescription
          title={name || ''}
          description={jobTitle || ''}
          classNameTitle="text-sm"
          classNameHeader="[&>p]:text-xs"
        />
      ),
    },
    {
      name: 'Liên hệ',
      key: 'contact',
      renderCell: ({
        row: {
          node: { phone, email },
        },
      }) => {
        return (
          <TitleWithDescription
            title={phone || ''}
            description={email || ''}
            classNameTitle="text-sm"
            classNameHeader="[&>p]:text-xs"
          />
        );
      },
    },
    {
      name: 'Khu vực',
      key: 'node.jobTitle',
      renderCell: ({ row: { node } }) => {
        return <span>{node?.province?.name || '-'}</span>;
      },
    },

    {
      name: 'Sản phẩm/Dịch vụ',
      key: 'node.productLeads',
      renderCell: ({ row: { node } }) => {
        const productNames
          = node?.productLeads?.edges
            ?.map(e => e?.node?.product?.name)
            .filter(Boolean) ?? [];
        return <span>{productNames?.join(', ') || '-'}</span>;
      },
    },

    {
      name: 'Nguồn',
      key: 'node.source',
      renderCell: ({ row: { node } }) => {
        const currentSource = optionSourceLead?.find(
          item => (item?.value as any) === node?.source,
        );
        return (
          <>
            {currentSource && (
              <BadgeUrgent
                className="w-fit"
                variant="solid"
                color={currentSource?.color as any}
              >
                {currentSource?.label}
              </BadgeUrgent>
            )}
            {!currentSource && '-'}
          </>
        );
      },
    },

    {
      name: 'Giá trị dự kiến',
      key: 'expectedValue',
      renderCell: ({
        row: {
          node: { expectedValue },
        },
      }) => <span>{numberMoneyVND(expectedValue ?? 0)}</span>,
    },

    {
      name: 'Trạng thái',
      key: 'node.status',
      renderCell: ({ row: { node } }) => {
        const currentStatus = optionsStatusLead?.find(
          item => (item?.value as any) === node?.status,
        );
        return (
          <>
            {currentStatus && (
              <BadgeUrgent
                className="w-fit"
                variant="solid"
                color={currentStatus?.variant as any}
              >
                {currentStatus?.label}
              </BadgeUrgent>
            )}
            {!currentStatus && '-'}
          </>
        );
      },
    },

    {
      name: 'Giai đoạn',
      key: 'sss',
    },

    {
      name: 'Phụ trách',
      key: 'assignee',
      renderCell: ({ row: { node } }) => {
        const firstName = node?.assignee?.name?.firstName ?? '';
        const lastName = node?.assignee?.name?.lastName ?? '';
        return (
          <span>{joinFullName({ name: { firstName, lastName } }) || '-'}</span>
        );
      },
    },

    {
      name: 'Tags',
      key: 'node.tags',
      renderCell: ({ row: { node } }) => {
        const tags = node?.tags ?? [];
        const isShow = tags?.length > 0;
        return (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag): ReactNode => {
              const currentTag = optionsTagsLead?.find(
                item => item?.value === tag,
              );
              return (
                <BadgeUrgent
                  variant="solid"
                  key={tag}
                  color={currentTag?.color as any}
                  className="w-fit"
                >
                  {currentTag?.label ?? '-'}
                </BadgeUrgent>
              );
            })}
            {!isShow && '-'}
          </div>
        );
      },
    },

    {
      name: 'Ngày tạo',
      key: 'createdAt',
      renderCell: ({ row: { node } }) => {
        return (
          <div className="flex flex-col gap-[2px]">
            <span>{node?.createdAt ? formatDate(node?.createdAt) : '-'}</span>
            <span className="text-gray-400">
              {node?.createdAt ? formatDate(node?.createdAt, 'HH:mm') : '-'}
            </span>
          </div>
        );
      },
    },

    {
      name: 'Lần cuối liên hệ',
      key: 'lastContactedAt',
      renderCell: ({ row: { node } }) => {
        return (
          <div className="flex flex-col gap-[2px]">
            <span>
              {node?.lastContactedAt ? formatDate(node?.lastContactedAt) : '-'}
            </span>
            <span className="text-gray-400">
              {node?.lastContactedAt
                ? formatDate(node?.lastContactedAt, 'HH:mm')
                : ''}
            </span>
          </div>
        );
      },
    },

    {
      name: 'Độ ưu tiên',
      key: 'node.priority',
      renderCell: ({ row: { node } }) => {
        const currentPriority = optionsPriorityLead?.find(
          item => item?.value === node?.priority,
        );
        return (
          <BadgeUrgent
            variant="solid"
            disableHover
            className="w-fit"
            color={currentPriority?.color as any}
          >
            {currentPriority?.label}
          </BadgeUrgent>
        );
      },
    },

    {
      name: 'Hành động tiếp theo',
      key: 'sssss',
    },

    // Người phụ trách
    {
      name: 'Phân công',
      key: 'node.assignee.name',
      renderCell: ({ row: { node } }) => {
        const firstName = node?.assignee?.name?.firstName ?? '';
        const lastName = node?.assignee?.name?.lastName ?? '';
        return (
          <span>{joinFullName({ name: { firstName, lastName } }) || '-'}</span>
        );
      },
    },
    // Hành động
    {
      name: 'Hành động',
      key: 'actions',
      width: 180,
      renderCell: ({ row: { node } }) => {
        const disabledUser = node?.status === LeadStatusEnum.CONVERTED;
        return (
          <ActionWapper>
            <ActionEye values={node} onClick={handleFormDetail} />
            <ActionEdit values={node} onClick={handleForm} />
            <ActionDownload values={node} onClick={handleExportLead} />
            <ActionUserConversion
              disabled={disabledUser}
              values={node}
              onClick={handleFormConversion}
            />
            <ActionDelete values={node.id as string} onClick={handleDelete} />
          </ActionWapper>
        );
      },
    },
  ];
};

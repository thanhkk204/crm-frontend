import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type {
  Lead,
  LeadPriorityEnum,
  LeadProductsOfInterestEnum,
  // LeadProductsOfInterestEnum,
  LeadRegionEnum,
  LeadTagsEnum,
} from '@/generated/graphql';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import type { ReactNode } from 'react';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import TitleWithDescription from '@/components/design/title-with-description';
import ActionDelete from '@/components/table-actions/action-delete';

import ActionDownload from '@/components/table-actions/action-download';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionEye from '@/components/table-actions/action-eye';
import ActionUserConversion from '@/components/table-actions/action-user-conversion';
import ActionWapper from '@/components/table-actions/action-wapper';
import { formatDate } from '@/utils/date/date';
import { joinFullName } from '@/utils/functions';
import { optionSourceLead, optionsStatusLead } from '../options/lead';

const VI_PRIORITY: Record<LeadPriorityEnum, string> = {
  HIGH: 'Cao',
  LOW: 'Thấp',
  MEDIUM: 'Trung bình',
  URGENT: 'Gấp',
};

const VI_REGION: Record<LeadRegionEnum, string> = {
  CENTRAL: 'Miền Trung',
  HANOI: 'Hà Nội',
  HCMC: 'TP.HCM',
  NORTH: 'Miền Bắc',
  SOUTH: 'Miền Nam',
};

const VI_PRODUCTS: Record<LeadProductsOfInterestEnum, string> = {
  CONSULTING: 'Gói tư vấn',
  PRODUCT_A: 'Sản phẩm A',
  PRODUCT_B: 'Sản phẩm B',
  SERVICE_A: 'Dịch vụ A',
  SERVICE_B: 'Dịch vụ B',
};

const VI_TAGS: Record<LeadTagsEnum, string> = {
  FOLLOW_UP: 'Theo dõi',
  HOT: 'Nóng',
  QUALIFIED: 'Đã xác thực',
  URGENT: 'Gấp',
  VIP: 'VIP',
};

const PRIORITY_COLORS: Record<LeadPriorityEnum, 'green' | 'yellow' | 'red' | 'gray' | 'brown'> = {
  LOW: 'gray',
  MEDIUM: 'yellow',
  HIGH: 'brown',
  URGENT: 'red',
};

const TAG_COLORS: Record<LeadTagsEnum, 'green' | 'yellow' | 'red' | 'gray' | 'brown'> = {
  FOLLOW_UP: 'yellow',
  HOT: 'red',
  QUALIFIED: 'green',
  URGENT: 'red',
  VIP: 'brown',
};

const formatCurrencyVND = (value?: number | null) =>
  value === null || value === undefined
    ? '-'
    : value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

export const columnTableLeads = ({
  handleDelete,
  handleForm,
  handleFormConversion,
  handleFormDetail,
}: IColumnSalesActivities): TColumnsTable<{ node: Lead }> => {
  return [
    {
      name: 'Khách hàng',
      key: 'customer',
      renderCell: ({ row: { node: { name, jobTitle } } }) => (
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
      renderCell: ({ row: { node: { phone, email } } }) => {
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
        const provinceName = node?.province?.name ?? '';
        const region = node?.region ? VI_REGION[node.region as LeadRegionEnum] : '';
        return <span>{provinceName || region || '-'}</span>;
      },
    },

    {
      name: 'Sản phẩm/Dịch vụ',
      key: 'node.productLeads',
      renderCell: ({ row: { node } }) => {
        const productNames = node?.productLeads?.edges?.map((e: any) => e?.node?.product?.name).filter(Boolean) ?? [];
        const interest = (node?.productsOfInterest || [])
          .filter(Boolean)
          .map((p: any) => (VI_PRODUCTS as any)?.[p] as any);
        const display = productNames.length > 0 ? productNames.join(', ') : interest.join(', ');
        return <span>{display || '-'}</span>;
      },
    },

    {
      name: 'Nguồn',
      key: 'node.source',
      renderCell: ({ row: { node } }) => {
        const currentSource = optionSourceLead?.find(item => (item?.value as any) === node?.source);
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
      renderCell: ({ row: { node: { expectedValue } } }) => <span>{formatCurrencyVND(expectedValue)}</span>,
    },

    {
      name: 'Trạng thái',
      key: 'node.status',
      renderCell: ({ row: { node } }) => {
        const currentStatus = optionsStatusLead?.find(item => (item?.value as any) === node?.status);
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
      key: 'ss2222s',
    },

    {
      name: 'Tags',
      key: 'node.tags',
      renderCell: ({ row: { node } }) => {
        const tags = node?.tags?.filter(Boolean) ?? [];
        if (!tags.length) {
          return <span>-</span>;
        }

        return (
          <div className="flex flex-wrap gap-1">
            {(tags ?? []).map((tag, index): ReactNode => {
              if (!tag) {
                return null;
              }
              // Map tag to Vietnamese if it matches enum values, otherwise use original tag
              let displayTag = tag;
              let color: 'green' | 'yellow' | 'red' | 'gray' | 'brown' = 'gray';

              // Try to match with enum values for translation and color
              const tagEnum = Object.entries(VI_TAGS).find(([key, label]) =>
                key === tag || label === tag,
              );

              if (tagEnum) {
                displayTag = tagEnum[1] as any; // Use Vietnamese translation
                color = TAG_COLORS[tagEnum[0] as LeadTagsEnum];
              }
              const key = `${tag}-${index}`;

              return (
                <BadgeUrgent
                  variant="solid"
                  key={key}
                  color={color as any}
                  className="text-xs px-2 py-0.5 h-5"
                >
                  {displayTag}
                </BadgeUrgent>
              );
            })}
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
      key: 'createdAt222',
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
      name: 'Độ ưu tiên',
      key: 'node.priority',
      renderCell: ({ row: { node } }) => {
        if (!node?.priority) {
          return <span>-</span>;
        }
        const priority = node.priority as LeadPriorityEnum;
        return (
          <BadgeUrgent
            className="w-fit"
            color={PRIORITY_COLORS[priority] as any}
          >
            {VI_PRIORITY[priority]}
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
        return <span>{joinFullName({ name: { firstName, lastName } }) || '-'}</span>;
      },
    },
    // Hành động
    {
      name: 'Hành động',
      key: 'actions',
      width: 180,
      renderCell: ({ row: { node } }) => (
        <ActionWapper>
          <ActionEye values={node} onClick={handleFormDetail} />
          <ActionEdit values={node} onClick={handleForm} />
          <ActionDownload values={node} />
          <ActionUserConversion values={node} onClick={handleFormConversion} />
          <ActionDelete values={node.id as string} onClick={handleDelete} />
        </ActionWapper>
      ),
    },
  ];
};

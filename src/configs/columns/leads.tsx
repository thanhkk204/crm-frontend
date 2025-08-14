import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type {
  Lead,
  LeadInteractionLevelEnum,
  LeadPriorityEnum,
  LeadProductsOfInterestEnum,
  LeadRegionEnum,
  LeadSourceEnum,
  LeadStatusEnum,
  LeadTagsEnum,
} from '@/generated/graphql';
import type { IConfigTableDefault } from '@/types/columns';
import TitleWithDescription from '@/components/design/title-with-description';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionWapper from '@/components/table-actions/action-wapper';
import BadgeStatus from '@/components/ui/badge-status';

import { joinFullName } from '@/utils/functions';

const VI_LEAD_STATUS: Record<LeadStatusEnum, string> = {
  CONTACTED: 'Đã liên hệ',
  CONVERTED: 'Đã chuyển đổi',
  NEGOTIATING: 'Đàm phán',
  NEW: 'Mới',
  NOT_INTERESTED: 'Không quan tâm',
  POTENTIAL: 'Tiềm năng',
  QUALIFIED: 'Đã xác thực',
};

const VI_PRIORITY: Record<LeadPriorityEnum, string> = {
  HIGH: 'Cao',
  LOW: 'Thấp',
  MEDIUM: 'Trung bình',
  URGENT: 'Gấp',
};

const VI_INTERACTION: Record<LeadInteractionLevelEnum, string> = {
  HIGH: 'Cao',
  LOW: 'Thấp',
  MEDIUM: 'Trung bình',
};

const VI_REGION: Record<LeadRegionEnum, string> = {
  CENTRAL: 'Miền Trung',
  HANOI: 'Hà Nội',
  HCMC: 'TP.HCM',
  NORTH: 'Miền Bắc',
  SOUTH: 'Miền Nam',
};

const VI_SOURCE: Record<LeadSourceEnum, string> = {
  API: 'API',
  FACEBOOK: 'Facebook',
  MANUAL: 'Thủ công',
  WEBSITE: 'Website',
  ZALO: 'Zalo',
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

// Color mappings for different enum types
const STATUS_COLORS: Record<LeadStatusEnum, 'green' | 'yellow' | 'red' | 'gray' | 'brown'> = {
  NEW: 'gray',
  CONTACTED: 'yellow',
  QUALIFIED: 'green',
  POTENTIAL: 'yellow',
  NEGOTIATING: 'brown',
  CONVERTED: 'green',
  NOT_INTERESTED: 'red',
};

const PRIORITY_COLORS: Record<LeadPriorityEnum, 'green' | 'yellow' | 'red' | 'gray' | 'brown'> = {
  LOW: 'gray',
  MEDIUM: 'yellow',
  HIGH: 'brown',
  URGENT: 'red',
};

const INTERACTION_COLORS: Record<LeadInteractionLevelEnum, 'green' | 'yellow' | 'red' | 'gray' | 'brown'> = {
  LOW: 'gray',
  MEDIUM: 'yellow',
  HIGH: 'green',
};

const SOURCE_COLORS: Record<LeadSourceEnum, 'green' | 'yellow' | 'red' | 'gray' | 'brown'> = {
  MANUAL: 'gray',
  WEBSITE: 'green',
  FACEBOOK: 'yellow',
  ZALO: 'yellow',
  API: 'brown',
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
}: IConfigTableDefault<Lead | undefined>): TColumnsTable<any> => {
  return [
    // Tổng quan khách hàng
    {
      name: 'KHÁCH HÀNG',
      key: 'customer',
      renderCell: ({ row: { node: { firstName, lastName, jobTitle } } }) => (
        <TitleWithDescription
          title={joinFullName({ name: { firstName: firstName ?? '', lastName: lastName ?? '' } })}
          description={jobTitle || ''}
          classNameTitle="text-sm"
          classNameHeader="[&>p]:text-xs"
        />
      ),
    },
    {
      name: 'LIÊN HỆ',
      key: 'contact',
      renderCell: ({ row: { node: { phone, email } } }) => (
        <TitleWithDescription
          title={phone || ''}
          description={email || ''}
          classNameTitle="text-sm"
          classNameHeader="[&>p]:text-xs"
        />
      ),
    },
    { name: 'CHỨC DANH', key: 'node.jobTitle' },
    // Địa lý & khu vực
    {
      name: 'KHU VỰC',
      key: 'node.province.name',
      renderCell: ({ row: { node } }) => {
        const provinceName = node?.province?.name ?? '';
        const region = node?.region ? VI_REGION[node.region as LeadRegionEnum] : '';
        return <span>{provinceName || region || '-'}</span>;
      },
    },
    // Sản phẩm/dịch vụ
    {
      name: 'SẢN PHẨM/DỊCH VỤ',
      key: 'node.productLeads',
      renderCell: ({ row: { node } }) => {
        const productNames = node?.productLeads?.edges?.map((e: any) => e?.node?.product?.name).filter(Boolean) ?? [];
        const interest = (node?.productsOfInterest || [])
          .filter(Boolean)
          .map((p: LeadProductsOfInterestEnum) => VI_PRODUCTS[p]);
        const display = productNames.length > 0 ? productNames.join(', ') : interest.join(', ');
        return <span>{display || '-'}</span>;
      },
    },

    // Enum & trạng thái
    {
      name: 'NGUỒN',
      key: 'node.source',
      renderCell: ({ row: { node } }) => {
        if (!node?.source) {
          return <span>-</span>;
        }
        const source = node.source as LeadSourceEnum;
        return (
          <BadgeStatus color={SOURCE_COLORS[source]} hiddenCircle>
            {VI_SOURCE[source]}
          </BadgeStatus>
        );
      },
    },
    {
      name: 'TRẠNG THÁI',
      key: 'node.status',
      renderCell: ({ row: { node } }) => {
        if (!node?.status) {
          return <span>-</span>;
        }
        const status = node.status as LeadStatusEnum;
        return (
          <BadgeStatus color={STATUS_COLORS[status]}>
            {VI_LEAD_STATUS[status]}
          </BadgeStatus>
        );
      },
    },
    {
      name: 'ƯU TIÊN',
      key: 'node.priority',
      renderCell: ({ row: { node } }) => {
        if (!node?.priority) {
          return <span>-</span>;
        }
        const priority = node.priority as LeadPriorityEnum;
        return (
          <BadgeStatus color={PRIORITY_COLORS[priority]} hiddenCircle>
            {VI_PRIORITY[priority]}
          </BadgeStatus>
        );
      },
    },
    {
      name: 'MỨC TƯƠNG TÁC',
      key: 'node.interactionLevel',
      renderCell: ({ row: { node } }) => {
        if (!node?.interactionLevel) {
          return <span>-</span>;
        }
        const level = node.interactionLevel as LeadInteractionLevelEnum;
        return (
          <BadgeStatus color={INTERACTION_COLORS[level]} hiddenCircle>
            {VI_INTERACTION[level]}
          </BadgeStatus>
        );
      },
    },
    // Số liệu & thông tin liên quan
    { name: 'ĐIỂM LEAD', key: 'node.leadScore' },
    {
      name: 'GIÁ TRỊ DỰ KIẾN',
      key: 'expectedValue',
      renderCell: ({ row: { node: { expectedValue } } }) => <span>{formatCurrencyVND(expectedValue)}</span>,
    },
    // Tags - hiển thị danh sách tags
    {
      name: 'TAGS',
      key: 'node.tags',
      renderCell: ({ row: { node } }) => {
        const tags = node?.tags?.filter(Boolean) ?? [];
        if (!tags.length) {
          return <span>-</span>;
        }

        return (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag: string, index: number) => {
              // Map tag to Vietnamese if it matches enum values, otherwise use original tag
              let displayTag = tag;
              let color: 'green' | 'yellow' | 'red' | 'gray' | 'brown' = 'gray';

              // Try to match with enum values for translation and color
              const tagEnum = Object.entries(VI_TAGS).find(([key, label]) =>
                key === tag || label === tag,
              );

              if (tagEnum) {
                displayTag = tagEnum[1]; // Use Vietnamese translation
                color = TAG_COLORS[tagEnum[0] as LeadTagsEnum];
              }

              return (
                <BadgeStatus
                  key={`${tag}-${index}`}
                  color={color}
                  hiddenCircle
                  className="text-xs px-2 py-0.5 h-5"
                >
                  {displayTag}
                </BadgeStatus>
              );
            })}
          </div>
        );
      },
    },

    // Văn bản dài
    { name: 'GHI CHÚ', key: 'node.notes' },
    { name: 'MÔ TẢ', key: 'node.description' },
    { name: 'NỘI DUNG', key: 'node.content' },

    // Người phụ trách
    {
      name: 'PHÂN CÔNG',
      key: 'node.assignee.name',
      renderCell: ({ row: { node } }) => {
        const firstName = node?.assignee?.name?.firstName ?? '';
        const lastName = node?.assignee?.name?.lastName ?? '';
        return <span>{joinFullName({ name: { firstName, lastName } }) || '-'}</span>;
      },
    },
    // Hành động
    {
      name: 'HÀNH ĐỘNG',
      key: 'actions',
      width: 180,
      renderCell: ({ row: { node } }) => (
        <ActionWapper>
          <ActionEdit values={node} onClick={handleForm} />
          <ActionDelete values={node.id as string} onClick={handleDelete} />
        </ActionWapper>
      ),
    },
  ];
};

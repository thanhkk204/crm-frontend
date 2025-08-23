import type { IOptionSelect } from '@/types/fields';

export const sortOptions: IOptionSelect[] = [
  { label: 'Tên A-Z', value: 'name_asc' },
  { label: 'Tên Z-A', value: 'name_desc' },
  { label: 'Tương tác gần nhất', value: 'last_desc' },
  { label: 'Tương tác lâu nhất', value: 'last_asc' },
  { label: 'Giá trị cao nhất', value: 'value_desc' },
  { label: 'Giá trị thấp nhất', value: 'value_asc' },
  { label: 'Ngày tạo mới nhất', value: 'created_desc' },
  { label: 'Ngày tạo cũ nhất', value: 'created_asc' },
];

export enum CustomerStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  AT_RISK = 'at_risk',
  VIP = 'vip',
}

export const statusOptions: IOptionSelect[] = [
  { label: 'Tất cả trạng thái', value: '' },
  { label: 'Đang hoạt động', value: CustomerStatus.ACTIVE },
  { label: 'Không hoạt động', value: CustomerStatus.INACTIVE },
  { label: 'Rủi ro', value: CustomerStatus.AT_RISK },
  { label: 'VIP', value: CustomerStatus.VIP },
];

// export const behaviorOptions: IOptionSelect[] = [
//   { label: 'Tất cả hành vi', value: '' },
//   { label: 'Khách hàng mới', value: CustomerBehaviorType.NEW_CUSTOMER },
//   { label: 'Khách hàng trung thành', value: CustomerBehaviorType.RETAINED_CUSTOMER },
//   { label: 'Khách hàng phát triển', value: CustomerBehaviorType.GROWING_CUSTOMER },
//   { label: 'Khách hàng quay lại', value: CustomerBehaviorType.RETURNING_CUSTOMER },
//   { label: 'Khách hàng rời bỏ', value: CustomerBehaviorType.CHURNED_CUSTOMER },
// ];

export const defaultColumnVisibility = {
  customer: true,
  phone: true,
  company: true,
  tier: true,
  behavior: true,
  status: true,
  revenue: true,
  lastOrder: true,
  lifetime: true,
  actions: true, // Always visible
};

export const columnLabels = [
  { id: 'customer', label: 'Khách hàng' },
  { id: 'phone', label: 'Điện thoại' },
  { id: 'company', label: 'Công ty' },
  { id: 'tier', label: 'Hạng' },
  { id: 'behavior', label: 'Hành vi' },
  { id: 'status', label: 'Trạng thái' },
  { id: 'revenue', label: 'Doanh thu' },
  { id: 'lastOrder', label: 'Đơn hàng cuối' },
  { id: 'lifetime', label: 'Thời gian KH' },
];

export const exportColumns = [
  { key: 'fullName', label: 'Họ tên' },
  { key: 'phone', label: 'Điện thoại' },
  { key: 'company', label: 'Công ty' },
  { key: 'tier', label: 'Hạng' },
  { key: 'behavior', label: 'Hành vi' },
  { key: 'status', label: 'Trạng thái' },
  { key: 'revenue', label: 'Doanh thu' },
  { key: 'lastOrder', label: 'Đơn hàng cuối' },
  { key: 'lifetime', label: 'Thời gian KH' },
];

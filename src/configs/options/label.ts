import type { IOptionSelect } from '@/types/fields';

// Color options
export const colorOptions = [
  { value: '#ef4444', label: 'Đỏ', color: '#ef4444' },
  { value: '#f97316', label: 'Cam', color: '#f97316' },
  { value: '#10b981', label: 'Xanh lá', color: '#10b981' },
  { value: '#3b82f6', label: 'Xanh dương', color: '#3b82f6' },
  { value: '#8b5cf6', label: 'Tím', color: '#8b5cf6' },
  { value: '#ec4899', label: 'Hồng', color: '#ec4899' },
  { value: '#6366f1', label: 'Indigo', color: '#6366f1' },
  { value: '#14b8a6', label: 'Teal', color: '#14b8a6' },
];

// Type options
export const typeOptions: IOptionSelect[] = [
  // { value: TagTypeEnum.lead, label: 'Lead', color: 'blue' },
  // { value: TagTypeEnum.deal, label: 'Deal', color: 'purple' },
  // { value: TagTypeEnum.customer, label: 'Khách hàng', color: 'green' },
  // { value: TagTypeEnum.task, label: 'Tác vụ', color: 'orange' },
];

// Scope options
export const scopeOptions: IOptionSelect[] = [
  // { value: TagScopeEnum.global, label: 'Toàn cục', color: 'indigo' },
  // { value: TagScopeEnum.group, label: 'Nhóm', color: 'cyan' },
  // { value: TagScopeEnum.personal, label: 'Cá nhân', color: 'blue' },
];

// Auto-assign condition options
export const conditionOptions = [
  { value: 'status', label: 'Trạng thái' },
  { value: 'source', label: 'Nguồn' },
  { value: 'priority', label: 'Độ ưu tiên' },
  { value: 'value', label: 'Giá trị' },
  { value: 'region', label: 'Khu vực' },
];

// Operator options
export const operatorOptions = [
  { value: 'equals', label: 'Bằng' },
  { value: 'not_equals', label: 'Không bằng' },
  { value: 'contains', label: 'Chứa' },
  { value: 'greater_than', label: 'Lớn hơn' },
  { value: 'less_than', label: 'Nhỏ hơn' },
];

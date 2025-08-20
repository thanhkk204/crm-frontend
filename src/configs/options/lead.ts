import { LeadPriorityEnum, LeadSource, LeadStatus, LeadTagsEnum } from '@/generated/graphql';

export const optionSourceLead = [
  { label: 'Zalo', value: LeadSource.ZALO, color: 'teal' },
  { label: 'Facebook', value: LeadSource.FACEBOOK, color: 'blue' },
  { label: 'Website', value: LeadSource.WEBSITE, color: 'green' },
  { label: 'Thủ công', value: LeadSource.MANUAL, color: 'gray' },
  { label: 'CSV Import', value: LeadSource.CSV_IMPORT, color: 'purple' },
  { label: 'API', value: LeadSource.API, color: 'pink' },
];

export const optionsStatusLead = [
  { label: 'Mới', value: LeadStatus.NEW, icon: 'CustomersIcon', color: 'text-gray-500', bg: 'bg-gray-100', variant: 'gray' },
  { label: 'Đã liên hệ', value: LeadStatus.CONTACTED, icon: 'HelphoneIcon', color: 'text-blue-500', bg: 'bg-blue-100', variant: 'blue' },
  { label: 'Đã xác định', value: LeadStatus.QUALIFIED, icon: 'IconIllustrationStar', color: 'text-green-500', bg: 'bg-green-100', variant: 'green' },
  { label: 'Báo giá', value: LeadStatus.POTENTIAL, icon: 'IconIllustrationCalendarEvent', color: 'text-yellow-500', bg: 'bg-yellow-100', variant: 'yellow' },
  { label: 'Đàm phán', value: LeadStatus.NOT_INTERESTED, icon: 'ReportIcon', color: 'text-orange-500', bg: 'bg-orange-100', variant: 'orange' },
  { label: 'Đã chuyển đổi', value: LeadStatus.CONVERTED, icon: 'IconIllustrationStar', color: 'text-purple-500', bg: 'bg-purple-100', variant: 'purple' },
];

export const optionsPriorityLead = [
  { label: 'Thấp', value: LeadPriorityEnum.LOW },
  { label: 'Trung bình', value: LeadPriorityEnum.MEDIUM },
  { label: 'Cao', value: LeadPriorityEnum.HIGH },
  { label: 'Gấp', value: LeadPriorityEnum.URGENT },
];

export const optionsTagsLead = [
  { label: 'Theo dõi', value: LeadTagsEnum.FOLLOW_UP },
  { label: 'Nóng', value: LeadTagsEnum.HOT },
  { label: 'Đã xác thực', value: LeadTagsEnum.QUALIFIED },
  { label: 'Gấp', value: LeadTagsEnum.URGENT },
  { label: 'VIP', value: LeadTagsEnum.VIP },
];

import {
  AiSuggestionPriorityEnum,
  AiSuggestionSuggestionTypeEnum,
  BestContactTimeEnum,
  ExpectedTimelineEnum,
  IndustryEnum,
  LeadCompanySizeEnum,
  LeadPriorityEnum,
  LeadSource,
  LeadStatusEnum,
  LeadTagsEnum,
  PreferredContactMethodEnum,
} from '@/generated/graphql';

export const optionSourceLead = [
  { label: 'Zalo', value: LeadSource.ZALO, color: 'teal' },
  { label: 'Facebook', value: LeadSource.FACEBOOK, color: 'blue' },
  { label: 'Website', value: LeadSource.WEBSITE, color: 'green' },
  { label: 'Thủ công', value: LeadSource.MANUAL, color: 'gray' },
  { label: 'CSV Import', value: LeadSource.CSV_IMPORT, color: 'purple' },
  { label: 'API', value: LeadSource.API, color: 'pink' },
];

export const optionsStatusLead = [
  {
    label: 'Mới',
    value: LeadStatusEnum.NEW,
    icon: 'CustomersIcon',
    color: 'text-gray-500',
    bg: 'bg-gray-100',
    variant: 'gray',
  },
  {
    label: 'Đã liên hệ',
    value: LeadStatusEnum.CONTACTED,
    icon: 'HelphoneIcon',
    color: 'text-blue-500',
    bg: 'bg-blue-100',
    variant: 'blue',
  },
  {
    label: 'Đã xác định',
    value: LeadStatusEnum.QUALIFIED,
    icon: 'IconIllustrationStar',
    color: 'text-green-500',
    bg: 'bg-green-100',
    variant: 'green',
  },
  {
    label: 'Báo giá',
    value: LeadStatusEnum.POTENTIAL,
    icon: 'IconIllustrationCalendarEvent',
    color: 'text-yellow-500',
    bg: 'bg-yellow-100',
    variant: 'yellow',
  },
  {
    label: 'Đàm phán',
    value: LeadStatusEnum.NEGOTIATING,
    icon: 'ReportIcon',
    color: 'text-orange-500',
    bg: 'bg-orange-100',
    variant: 'orange',
  },
  {
    label: 'Đã chuyển đổi',
    value: LeadStatusEnum.CONVERTED,
    icon: 'IconIllustrationStar',
    color: 'text-purple-500',
    bg: 'bg-purple-100',
    variant: 'purple',
  },
];

export const optionsPriorityLead = [
  { label: 'Thấp', value: LeadPriorityEnum.LOW, color: 'gray' },
  { label: 'Trung bình', value: LeadPriorityEnum.MEDIUM, color: 'yellow' },
  { label: 'Cao', value: LeadPriorityEnum.HIGH, color: 'red' },
  { label: 'Gấp', value: LeadPriorityEnum.URGENT, color: 'orange' },
];

export const optionsTagsLead = [
  { label: 'Theo dõi', value: LeadTagsEnum.FOLLOW_UP, color: 'blue' },
  { label: 'Nóng', value: LeadTagsEnum.HOT, color: 'red' },
  { label: 'Đã xác thực', value: LeadTagsEnum.QUALIFIED, color: 'green' },
  { label: 'Gấp', value: LeadTagsEnum.URGENT, color: 'purple' },
  { label: 'VIP', value: LeadTagsEnum.VIP, color: 'yellow' },
];

export const optionsPreferredContactMethod = [
  { label: 'Email', value: PreferredContactMethodEnum.EMAIL },
  { label: 'Điện thoại', value: PreferredContactMethodEnum.PHONE },
  { label: 'WhatsApp', value: PreferredContactMethodEnum.WHATSAPP },
  { label: 'Gặp trực tiếp', value: PreferredContactMethodEnum.IN_PERSON },
];

export const optionsPreferredTime = [
  { label: 'Buổi sáng (8-12h)', value: BestContactTimeEnum.MORNING },
  { label: 'Buổi chiều (13-17h)', value: BestContactTimeEnum.AFTERNOON },
  { label: 'Buổi tối (18-20h)', value: BestContactTimeEnum.EVENING },
  { label: 'Bất cứ lúc nào', value: BestContactTimeEnum.ANYTIME },
];

export const optionsTimeline = [
  { label: 'Ngay lập tức', value: ExpectedTimelineEnum.IMMEDIATE },
  { label: 'Trong 1 tháng', value: ExpectedTimelineEnum.WITHIN_1_MONTH },
  { label: '1-3 tháng', value: ExpectedTimelineEnum.ONE_TO_THREE_MONTHS },
  { label: '3-6 tháng', value: ExpectedTimelineEnum.THREE_TO_SIX_MONTHS },
  { label: '6-12 tháng', value: ExpectedTimelineEnum.SIX_TO_TWELVE_MONTHS },
  { label: 'Trên 12 tháng', value: ExpectedTimelineEnum.OVER_1_YEAR },
  // { label: 'Chưa xác định', value: 'undefined' },
];

export const optionsIndustry = [
  { label: 'Công nghệ thông tin', value: IndustryEnum.IT },
  { label: 'Tài chính - Ngân hàng', value: IndustryEnum.FINANCE_BANKING },
  { label: 'Y tế - Sức khỏe', value: IndustryEnum.HEALTHCARE },
  { label: 'Giáo dục', value: IndustryEnum.EDUCATION },
  { label: 'Bán lẻ', value: IndustryEnum.RETAIL },
  { label: 'Sản xuất', value: IndustryEnum.MANUFACTURING },
  { label: 'Bất động sản', value: IndustryEnum.REAL_ESTATE },
  { label: 'Tư vấn', value: IndustryEnum.CONSULTING },
  { label: 'Marketing', value: IndustryEnum.MARKETING },
  { label: 'Vận chuyển - Logistics', value: IndustryEnum.LOGISTICS },
  { label: 'Khác', value: IndustryEnum.OTHER },
];

export const optionsCompanySize = [
  { label: '1-10 nhân viên', value: LeadCompanySizeEnum.ONE_TO_TEN },
  { label: '11-50 nhân viên', value: LeadCompanySizeEnum.ELEVEN_TO_FIFTY },
  {
    label: '51-200 nhân viên',
    value: LeadCompanySizeEnum.FIFTY_ONE_TO_TWO_HUNDRED,
  },
  {
    label: '201-500 nhân viên',
    value: LeadCompanySizeEnum.TWO_HUNDRED_ONE_TO_FIVE_HUNDRED,
  },
  {
    label: '501-1000 nhân viên',
    value: LeadCompanySizeEnum.FIVE_HUNDRED_ONE_TO_ONE_THOUSAND,
  },
  { label: '1000+ nhân viên', value: LeadCompanySizeEnum.ONE_THOUSAND_PLUS },
];

export const optionsAiSuggestions = [
  { label: 'Thấp', value: AiSuggestionPriorityEnum.low, color: 'gray' },
  { label: 'Trung bình', value: AiSuggestionPriorityEnum.medium, color: 'yellow' },
  { label: 'Cao', value: AiSuggestionPriorityEnum.high, color: 'red' },
  { label: 'Gấp', value: AiSuggestionPriorityEnum.critical, color: 'orange' },
];

export const optionsAiSuggestionType = [
  { label: 'Gọi khách', value: AiSuggestionSuggestionTypeEnum.call_leads, color: 'blue' },
  { label: 'Theo dõi', value: AiSuggestionSuggestionTypeEnum.follow_up, color: 'yellow' },
  { label: 'Tối ưu', value: AiSuggestionSuggestionTypeEnum.optimize_process, color: 'purple' },
  { label: 'Hẹn demo', value: AiSuggestionSuggestionTypeEnum.schedule_demo, color: 'orange' },
  { label: 'Gửi mail', value: AiSuggestionSuggestionTypeEnum.send_email, color: 'green' },
];

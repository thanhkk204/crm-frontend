export const tierData = [
  {
    title: 'Khách hàng Kim cương',
    count: 2,
    growth: 8,
    type: 'diamond' as const,
  },
  { title: 'Khách hàng Vàng', count: 2, growth: 5, type: 'gold' as const },
  { title: 'Khách hàng Bạc', count: 3, growth: 12, type: 'silver' as const },
  { title: 'Khách hàng Đồng', count: 2, growth: 3, type: 'bronze' as const },
  { title: 'Khách hàng Mới', count: 1, growth: 15, type: 'new' as const },
  { title: 'Khách quay lại', count: 1, growth: 7, type: 'return' as const },
];

export const aiSuggestions = [
  {
    type: 'high' as const,
    title: 'Ưu tiên cao',
    customers: [
      { name: 'Đặng Thị Mai', days: 35 },
      { name: 'Hoàng Minh Đức', days: 136 },
      { name: 'Lê Minh Cường', days: 54 },
      { name: 'Xem tất cả (5)', days: 0, isLink: true },
    ],
  },
  {
    type: 'medium' as const,
    title: 'Cần theo dõi',
    customers: [
      { name: 'Lý Văn Phong', days: 19 },
      { name: 'Xem tất cả (1)', days: 0, isLink: true },
    ],
  },
  {
    type: 'low' as const,
    title: 'Cơ hội bán thêm',
    customers: [
      { name: 'Cao Minh Tâm', days: 82 },
      { name: 'Dương Thị Hạnh', days: 72 },
      { name: 'Nguyễn Thị Uyên', days: 88 },
      { name: 'Xem tất cả (5)', days: 0, isLink: true },
    ],
  },
];

export const statsCards = [
  {
    title: 'ĐỘ CHÍNH XÁC AI',
    value: '94.5%',
    description: 'Độ chính xác dự đoán trong 30 ngày qua',
    icon: 'TrendingUp',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'KHÁCH HÀNG RỦI RO',
    value: '4',
    description: 'Cần can thiệp ngay',
    icon: 'AlertTriangle',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    title: 'CƠ HỘI UPSELL',
    value: '2',
    description: 'Khách hàng tiềm năng',
    icon: 'IconTarget',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'DOANH THU DỰ KIẾN',
    value: '$16,000,737',
    description: 'Trong 3 tháng tới',
    icon: 'DollarSign',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
];

export const aiActions = [
  {
    title: 'Xử lý khẩn cấp',
    description: 'Liên hệ 4 khách hàng rủi ro cao',
    icon: 'AlertTriangle',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    action: 'Ưu tiên cao',
  },
  {
    title: 'Khai thác cơ hội',
    description: 'Tạo đề xuất cho 4 khách hàng tiềm năng',
    icon: 'TrendingUp',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    action: 'Cơ hội tốt',
  },
  {
    title: 'Email tự động',
    description: 'Thiết lập cho 5 khách hàng lâu không tương tác',
    icon: 'IconMail',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    action: 'Tự động hóa',
  },
  {
    title: 'Báo cáo chi tiết',
    description: 'Tạo báo cáo phân tích cho management',
    icon: 'BarChart3',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    action: 'Báo cáo',
  },
];

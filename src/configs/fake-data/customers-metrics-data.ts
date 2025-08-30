import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle,
  DollarSign,
  Pause,
  Shield,
  Star,
  Users,
  XCircle,
} from 'lucide-react';

export const analysisMetrics = [
  {
    title: 'Tổng khách hàng',
    value: '14',
    change: '+12%',
    changeType: 'increase' as const,
    period: 'so với tháng trước',
    icon: Users,
    color: 'blue' as const,
  },
  {
    title: 'Tổng doanh thu',
    value: '13,100,000 VND',
    change: '+8.5%',
    changeType: 'increase' as const,
    period: 'so với tháng trước',
    icon: DollarSign,
    color: 'green' as const,
  },
  {
    title: 'Doanh thu trung bình/KH',
    value: '935,714 VND',
    change: '+5.2%',
    changeType: 'increase' as const,
    period: 'so với tháng trước',
    icon: BarChart3,
    color: 'blue' as const,
  },
];

export const statusDistribution = {
  title: 'Phân bố theo trạng thái',
  items: [
    {
      label: 'Hoạt động',
      value: 6,
      percentage: 42.9,
      color: 'green' as const,
      icon: CheckCircle,
    },
    {
      label: 'Có nguy cơ',
      value: 2,
      percentage: 14.3,
      color: 'yellow' as const,
      icon: AlertTriangle,
    },
    {
      label: 'Không hoạt động',
      value: 2,
      percentage: 14.3,
      color: 'blue' as const,
      icon: Pause,
    },
    {
      label: 'Đã rời bỏ',
      value: 1,
      percentage: 7.1,
      color: 'red' as const,
      icon: XCircle,
    },
    {
      label: 'Ngủ đông',
      value: 1,
      percentage: 7.1,
      color: 'gray' as const,
      icon: Activity,
    },
  ],
};

export const customerTypeDistribution = {
  title: 'Phân bố theo loại khách hàng',
  items: [
    {
      label: 'Kim cương',
      value: 2,
      percentage: 14.3,
      color: 'cyan' as const,
      icon: Award,
    },
    {
      label: 'Vàng',
      value: 2,
      percentage: 14.3,
      color: 'yellow' as const,
      icon: Star,
    },
    {
      label: 'Bạc',
      value: 3,
      percentage: 21.4,
      color: 'gray' as const,
      icon: Shield,
    },
    {
      label: 'Đồng',
      value: 2,
      percentage: 14.3,
      color: 'orange' as const,
      icon: Award,
    },
  ],
};

export const categoryAnalysis = [
  {
    title: 'Phân tích theo ngành nghề',
    items: [
      { label: 'Y tế', value: '1 KH (7.1%)', revenue: '3,200,000 VND' },
      { label: 'Xây dựng', value: '1 KH (7.1%)', revenue: '1,800,000 VND' },
      { label: 'Vận tải', value: '1 KH (7.1%)', revenue: '0 VND' },
      { label: 'Thời trang', value: '1 KH (7.1%)', revenue: '680,000 VND' },
      { label: 'Tài chính', value: '1 KH (7.1%)', revenue: '0 VND' },
      { label: 'Sản xuất', value: '1 KH (7.1%)', revenue: '800,000 VND' },
    ],
  },
  {
    title: 'Phân tích theo khu vực',
    items: [
      { label: 'TP.HCM', value: '7 KH (50.0%)', revenue: '982,857 VND' },
      { label: 'Đà Nẵng', value: '2 KH (14.3%)', revenue: '1,000,000 VND' },
      { label: 'Hà Nội', value: '4 KH (28.6%)', revenue: '942,500 VND' },
      { label: 'Hải Phòng', value: '1 KH (7.1%)', revenue: '450,000 VND' },
    ],
  },
];

export const remarketingData = [
  {
    title: 'Phản hồi và Tương tác',
    items: [
      {
        label: 'Ưa thích Email',
        value: 6,
        percentage: 42.9,
        priority: 'high' as const,
      },
      {
        label: 'Ưa thích Điện thoại',
        value: 4,
        subtitle: 'Cần xử lý ngay',
        priority: 'high' as const,
      },
      {
        label: 'Ưa thích Chat',
        value: 2,
        subtitle: 'Theo dõi thường xuyên',
        priority: 'medium' as const,
      },
      {
        label: 'Tương tác gần đây',
        value: 41,
        subtitle: 'Campaigns gần đây',
        priority: 'info' as const,
        isPercentage: true,
      },
    ],
  },
  {
    title: 'Thông tin Remarketing',
    items: [
      {
        label: 'Cần Remarketing',
        value: 6,
        percentage: 42.9,
        priority: 'high' as const,
      },
      {
        label: 'Ưu tiên cao',
        value: 4,
        subtitle: 'Cần xử lý ngay',
        priority: 'high' as const,
      },
      {
        label: 'Ưu tiên trung bình',
        value: 2,
        subtitle: 'Theo dõi thường xuyên',
        priority: 'medium' as const,
      },
      {
        label: 'Tỷ lệ mở TB',
        value: 41,
        subtitle: 'Campaigns gần đây',
        priority: 'info' as const,
        isPercentage: true,
      },
    ],
  },
];

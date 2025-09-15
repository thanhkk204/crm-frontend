'use client';
import TextWithIcon from '@/components/design/text-with-icon';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import {
  aiActions,
  statsCards,
} from '@/configs/fake-data/customers-analytics-data';
import { IconMail, IconTarget } from '@tabler/icons-react';
import {
  AlertTriangle,
  BarChart3,
  DollarSign,
  TrendingUp,
  Users,
} from 'lucide-react';

// Icon mapping for dynamic rendering
const iconMap = {
  TrendingUp,
  AlertTriangle,
  IconTarget,
  DollarSign,
  BarChart3,
  IconMail,
  Users,
};

export const CustomerAITab = () => {
  return (
    <div className="mt-5 space-y-5">
      {/* AI Insights Header */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg shadow-sm border border-purple-200 p-6 space-y-4">
        <TextWithIcon
          icon="IconSparkles"
          title="AI Insights - Phân tích thống minh"
          description="Tự động phân tích và dự đoán xu hướng khách hàng"
          classNameTitle="text-xl"
          color="purple"
          iconProps={{ size: 24 }}
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => {
            const key = `stats-${index}`;
            const IconComponent = iconMap[stat.icon as keyof typeof iconMap];

            return (
              <Card
                key={key}
                className={`border-0 shadow-sm ${stat.bgColor} shadow-md border`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xs font-medium text-gray-600 uppercase tracking-wider">
                      {stat.title}
                    </CardTitle>
                    {IconComponent && (
                      <IconComponent className={`h-5 w-5 ${stat.color}`} />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emergency Alerts */}
        <Card className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900">
              Cảnh báo khẩn cấp
            </h4>
          </div>

          <div className="space-y-4">
            <div className="bg-red-50 border-l-4 border-red-400 p-4">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-red-800">
                  🚨 Khách hàng rủi ro cao
                </h5>
                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                  4 khách hàng
                </span>
              </div>

              <div className="space-y-2">
                {[
                  { name: 'Hoàng Minh Đức', days: 136, risk: '95% rủi ro' },
                  { name: 'Lê Minh Cường', days: 54, risk: '75% rủi ro' },
                  { name: 'Phùng Thị Hương', days: 71, risk: '85% rủi ro' },
                ].map((customer, index) => {
                  const key = `customer-${index}`;
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between bg-white p-2 rounded"
                    >
                      <div>
                        <span className="text-sm font-medium text-red-700">
                          {customer.name}
                        </span>
                        <p className="text-xs text-red-600">
                          {customer.days}
                          {' '}
                          ngày không tương tác
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                          {customer.risk}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-red-200">
                <p className="text-xs text-red-700 mb-2">
                  💡 Gợi ý AI: Liên hệ ngay trong 24h để giữ chân khách hàng
                </p>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    className="text-xs bg-red-600 text-white hover:bg-red-700"
                  >
                    Gọi ngay
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs border-red-600 text-red-600 hover:bg-red-50"
                  >
                    Tạo chiến dịch
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-orange-800">
                  😴 Khách hàng không hoạt động
                </h5>
                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                  3 khách hàng
                </span>
              </div>
              <p className="text-xs text-orange-700 mb-2">
                💡 Gợi ý AI: Tạo email tự động để tái kích hoạt
              </p>
              <Button
                size="sm"
                className="text-xs bg-orange-600 text-white hover:bg-orange-700"
              >
                Thiết lập email tự động
              </Button>
            </div>
          </div>
        </Card>

        {/* Growth Opportunities */}
        <Card className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900">
              Cơ hội tăng trưởng
            </h4>
          </div>

          <div className="space-y-4">
            <div className="bg-green-50 border-l-4 border-green-400 p-4">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-green-800">
                  📈 Cơ hội nâng cấp
                </h5>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  2 khách hàng
                </span>
              </div>

              <div className="space-y-2">
                {[
                  {
                    name: 'Cao Minh Tâm',
                    score: 82,
                    potential: '+$1,452,384 tiềm năng',
                  },
                  {
                    name: 'Nguyễn Thị Uyên',
                    score: 88,
                    potential: '+$777,216 tiềm năng',
                  },
                ].map((customer, index) => {
                  const key = `customer-${index}`;
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between bg-white p-2 rounded"
                    >
                      <div>
                        <span className="text-sm font-medium text-green-700">
                          {customer.name}
                        </span>
                        <p className="text-xs text-green-600">
                          Điểm tương tác:
                          {customer.score}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          {customer.potential}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-green-200">
                <p className="text-xs text-green-700 mb-2">
                  💡 Gợi ý AI: Đề xuất gói premium hoặc dịch vụ bổ sung
                </p>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    className="text-xs bg-green-600 text-white hover:bg-green-700"
                  >
                    Tạo đề xuất
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs border-green-600 text-green-600 hover:bg-green-50"
                  >
                    Lên lịch gọi
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-blue-800">
                  🎯 Cơ hội bán chéo
                </h5>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                  13 khách hàng
                </span>
              </div>
              <p className="text-xs text-blue-700 mb-2">
                💡 Gợi ý AI: Khách hàng này thường mua nhiều lần, có thể quan
                tâm đến sản phẩm bổ sung
              </p>
              <Button
                size="sm"
                className="text-xs bg-blue-600 text-white hover:bg-blue-700"
              >
                Xem sản phẩm liên quan
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Predictions Card */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-purple-600" />
            <CardTitle className="text-lg">Dự đoán xu hướng</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Dự báo doanh thu',
                icon: TrendingUp,
                color: 'green',
                data: [
                  { label: 'Tháng này', value: '$4,800,211' },
                  { label: '3 tháng tới', value: '$16,000,737' },
                  {
                    label: 'Tăng trưởng dự kiến',
                    value: '+24%',
                    highlight: true,
                  },
                ],
                badge:
                  '🎯 AI tin tưởng 87% vào dự báo này dựa trên lịch sử giao dịch',
                badgeVariant: 'success' as const,
              },
              {
                title: 'Dự báo churn',
                icon: AlertTriangle,
                color: 'red',
                data: [
                  { label: 'Rủi ro cao', value: '4 khách hàng' },
                  { label: 'Rủi ro trung bình', value: '2 khách hàng' },
                  {
                    label: 'Tỷ lệ churn dự kiến',
                    value: '8.2%',
                    highlight: true,
                  },
                ],
                badge:
                  '🎯 Cần thiết lập thời cơ thể giám 60% khách hàng rủi ro',
                badgeVariant: 'destructive' as const,
              },
              {
                title: 'Xu hướng tương tác',
                icon: Users,
                color: 'blue',
                data: [
                  { label: 'Điểm TB hiện tại', value: '59' },
                  { label: 'Dự báo sau 30 ngày', value: '62' },
                  { label: 'Cải thiện dự kiến', value: '+5%', highlight: true },
                ],
                badge: '🎯 Chiến dịch remarketing sẽ tăng 15% tương tác',
                badgeVariant: 'navyBlue' as const,
              },
            ].map((prediction, index) => {
              const key = `prediction-${index}`;
              return (
                <div
                  key={key}
                  className={`bg-${prediction.color}-50 p-4 rounded-lg`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <prediction.icon
                      className={`h-4 w-4 text-${prediction.color}-600`}
                    />
                    <h3 className={`font-medium text-${prediction.color}-800`}>
                      {prediction.title}
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {prediction.data.map((item, dataIndex) => {
                      const keyItem = `data-${dataIndex}`;
                      return (
                        <div key={keyItem} className="flex justify-between">
                          <span className="text-sm text-gray-600">
                            {item.label}
                          </span>
                          <span
                            className={`font-medium ${item.highlight ? `text-${prediction.color}-600` : ''}`}
                          >
                            {item.value}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <Badge
                    className="gap-2 mt-2 w-full"
                    variant={prediction.badgeVariant}
                  >
                    {prediction.badge}
                  </Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Additional Analysis Cards */}
      <div className="grid grid-cols-2 gap-5">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <TextWithIcon
              icon="IconCalendar"
              title="Phân tích theo ngành"
              color="purple"
            />
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-800">
                  Tài chính
                </span>
                <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                  1 khách hàng
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <div className="text-gray-500">Doanh thu TB</div>
                  <div className="font-medium">$7,313</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-500">Tương tác TB</div>
                  <div className="font-medium">15</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-500">Rủi ro cao</div>
                  <div className="font-medium text-red-600">1</div>
                </div>
              </div>
              <div className="mt-2 p-2 bg-red-50 rounded">
                <p className="text-xs text-red-700">
                  💡 Gợi ý: Ngành Tài chính đang có xu hướng churn cao, cần chú
                  ý
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <TextWithIcon
              icon="IconCalendar"
              title="Phân tích vòng đời khách hàng"
              color="purple"
            />
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-80">
              <div className="space-y-1">
                {[
                  {
                    status: 'Hoạt động',
                    count: 6,
                    percentage: 42.9,
                    color: 'green',
                  },
                  {
                    status: 'Có nguy cơ',
                    count: 2,
                    percentage: 14.3,
                    color: 'yellow',
                  },
                  {
                    status: 'Không hoạt động',
                    count: 2,
                    percentage: 14.3,
                    color: 'blue',
                  },
                  {
                    status: 'Đã rời bỏ',
                    count: 1,
                    percentage: 7.1,
                    color: 'red',
                  },
                  {
                    status: 'Ngủ đông',
                    count: 1,
                    percentage: 7.1,
                    color: 'gray',
                  },
                ].map((item, index) => {
                  const key = `item-${index}`;
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-3 h-3 rounded-full bg-${item.color}-500`}
                        >
                        </div>
                        <span className="text-sm font-medium capitalize">
                          {item.status}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{item.count}</div>
                        <div className="text-xs text-gray-500">
                          {item.percentage}
                          %
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="mt-4 p-3 bg-blue-50 rounded">
              <p className="text-xs text-blue-700 mb-2">
                🎯 Khuyến nghị AI cho tối ưu vòng đời:
              </p>
              <ul className="text-xs text-blue-600 space-y-1">
                <li>
                  • Chuyển đổi 75% khách hàng 'new' thành 'active' trong 30 ngày
                </li>
                <li>
                  • Giảm 50% khách hàng 'at-risk' thông qua chăm sóc tích cực
                </li>
                <li>
                  • Tái kích hoạt 30% khách hàng 'dormant' qua email marketing
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Action Center */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <TextWithIcon
            icon="IconSparkles"
            title="Trung tâm hành động AI"
            color="purple"
          />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiActions.map((action, index) => {
              const key = `ai-actions-${index}`;
              const IconComponent
                = iconMap[action.icon as keyof typeof iconMap];

              return (
                <Card key={key} className={`border-0 ${action.bgColor}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      {IconComponent && (
                        <IconComponent className={`h-6 w-6 ${action.color}`} />
                      )}
                      <h3 className="font-medium">{action.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {action.description}
                    </p>
                    <Button size="sm" className="w-full">
                      {action.action}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

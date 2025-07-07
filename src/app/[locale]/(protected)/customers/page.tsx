'use client';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { ActionButtons } from '@/components/customers/action-buttons';
import { AISuggestionCard } from '@/components/customers/ai-suggestion-card';
import { CategoryCard } from '@/components/customers/category-card';
import { CustomerTierCard } from '@/components/customers/customer-tier-card';
import { MetricCustomerCard } from '@/components/customers/metric-customer-card';
import { RemarketingCard } from '@/components/customers/remarketing-card';
import { ScoreCard } from '@/components/customers/score-card';
import { StatusCard } from '@/components/customers/status-customer-card';
import TextWithIcon from '@/components/design/text-with-icon';
import TitleWithDescription from '@/components/design/title-with-description';
import { ModalCustomer } from '@/components/modal/customers/modal-customer';
import { ModalCustomerTier } from '@/components/modal/customers/modal-customer-tier';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { IconInfoCircle, IconMail, IconTarget } from '@tabler/icons-react';
import { Activity, AlertTriangle, Award, BarChart3, CheckCircle, DollarSign, Heart, Pause, Shield, Star, TrendingUp, Users, XCircle } from 'lucide-react';
import { FaMapPin } from 'react-icons/fa6';

const CustomersPage = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isOpenTier, onOpen: onOpenTier, onClose: onCloseTier } = useDisclosure();
  const tierData = [
    { title: 'Khách hàng Kim cương', count: 2, growth: 8, type: 'diamond' as const },
    { title: 'Khách hàng Vàng', count: 2, growth: 5, type: 'gold' as const },
    { title: 'Khách hàng Bạc', count: 3, growth: 12, type: 'silver' as const },
    { title: 'Khách hàng Đồng', count: 2, growth: 3, type: 'bronze' as const },
    { title: 'Khách hàng Mới', count: 1, growth: 15, type: 'new' as const },
    { title: 'Khách quay lại', count: 1, growth: 7, type: 'return' as const },
  ];

  const aiSuggestions = [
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

  const statsCards = [
    {
      title: 'ĐỘ CHÍNH XÁC AI',
      value: '94.5%',
      description: 'Độ chính xác dự đoán trong 30 ngày qua',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'KHÁCH HÀNG RỦI RO',
      value: '4',
      description: 'Cần can thiệp ngay',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'CƠ HỘI UPSELL',
      value: '2',
      description: 'Khách hàng tiềm năng',
      icon: IconTarget,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'DOANH THU DỰ KIẾN',
      value: '$16,000,737',
      description: 'Trong 3 tháng tới',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  const aiActions = [
    {
      title: 'Xử lý khẩn cấp',
      description: 'Liên hệ 4 khách hàng rủi ro cao',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      action: 'Ưu tiên cao',
    },
    {
      title: 'Khai thác cơ hội',
      description: 'Tạo đề xuất cho 4 khách hàng tiềm năng',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      action: 'Cơ hội tốt',
    },
    {
      title: 'Email tự động',
      description: 'Thiết lập cho 5 khách hàng lâu không tương tác',
      icon: IconMail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      action: 'Tự động hóa',
    },
    {
      title: 'Báo cáo chi tiết',
      description: 'Tạo báo cáo phân tích cho management',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      action: 'Báo cáo',
    },
  ];

  return (
    <TitleWithDescription
      title="Chăm sóc khách hàng"
      description="Quản lý thông tin chi tiết và hành vi khách hàng"
      className="w-full space-y-6"
    >
      <ActionButtons
        onAddCustomerAction={onOpen}
      />

      <TitleWithDescription
        classNameHeader="[&>h3]:text-xl [&>h3]:font-medium"
        headingLevel="h3"
        title="Phân loại khách hàng"
        className="flex items-center gap-5 justify-between"
      >
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="text-blue-600 border-blue-200 hover:bg-blue-50 transition-all duration-200"
          >
            Tất cả
            <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-700">8</Badge>
          </Button>

          <Button
            variant="outline"
            className="text-orange-600 border-orange-200 hover:bg-orange-50 transition-all duration-200"
            onClick={onOpenTier}
          >
            <IconInfoCircle className="w-4 h-4 mr-2" />
            Định nghĩa phân hạng
          </Button>

        </div>
      </TitleWithDescription>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {tierData.map((tier, index) => {
          const keyTier = `tier-${index}`;
          return (
            <CustomerTierCard
              key={keyTier}
              {...tier}
              className="animate-slide-in-up"
            />
          );
        })}
      </div>

      <div className="mb-6 sm:mb-8">
        <Card className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-blue-200 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <TextWithIcon
                icon="IconBolt"
                classNameIcon="p-3 bg-gradient-to-r from-blue-600 to-purple-600 p-3 text-white"
                rounded="xl"
                title="Gợi ý AI - Cần hành động ngay"
                classNameTitle="text-base font-medium"
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {aiSuggestions.map((suggestion, index) => {
                const key = `ai-${index}`;
                return (
                  <AISuggestionCard
                    key={key}
                    {...suggestion}
                    className="animate-fade-in"
                  />
                );
              })}
            </div>

          </CardContent>
          <CardFooter className="border-t p-6 flex items-center gap-3">
            <Badge className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded-full hover:bg-red-200 transition-colors">
              📞 Gọi khách hàng rủi ro cao (4)
            </Badge>

            <Badge className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full hover:bg-yellow-200 transition-colors">
              ✉️ Email theo dõi (6)
            </Badge>

            <Badge className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full hover:bg-green-200 transition-colors">
              🎯 Tạo chiến dịch upsell (7)
            </Badge>

            <Badge className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full hover:bg-purple-200 transition-colors">
              📊 Báo cáo chi tiết
            </Badge>
          </CardFooter>
        </Card>
      </div>

      <Tabs defaultValue="list">
        <TabsList>
          <TabsTrigger value="list">
            🗂️ Danh sách
          </TabsTrigger>
          <TabsTrigger value="analysis">
            📊 Phân tích
          </TabsTrigger>
          <TabsTrigger value="ai">
            🤖 AI Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-5 space-y-5">
          <Button variant="outline">Bộ lọc nâng cao</Button>

          <Card className="rounded-lg p-4 space-y-5">
            <TitleWithDescription
              title="Danh sách khách hàng"
              className="w-full flex items-center justify-between"
              headingLevel="h3"
              classNameHeader="[&>h3]:text-base"
            >
              <div className="flex items-center gap-5 [&>*]:w-44">
                <InputFilter placeholder="Tìm kiếm khách hàng" />
                <SelectField options={[]} placeholder="Sắp xếp theo tên" />
                <SelectField options={[]} placeholder="Tất cả trạng thái" />
                <SelectField options={[]} placeholder="Tất cả hạng" />
                <SelectField options={[]} placeholder="Tất cả sản phẩm" />
              </div>
            </TitleWithDescription>

            <ReactTableGridCustom columns={[]} data={[]} />
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="mt-5 space-y-5">
          <Button variant="outline">Bộ lọc nâng cao</Button>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <MetricCustomerCard
              title="Tổng khách hàng"
              value="14"
              change="+12%"
              changeType="increase"
              period="so với tháng trước"
              icon={<Users className="h-5 w-5 text-blue-500" />}
              color="blue"
            />
            <MetricCustomerCard
              title="Tổng doanh thu"
              value="13,100,000 VND"
              change="+8.5%"
              changeType="increase"
              period="so với tháng trước"
              icon={<DollarSign className="h-5 w-5 text-green-500" />}
              color="green"
            />
            <MetricCustomerCard
              title="Doanh thu trung bình/KH"
              value="935,714 VND"
              change="+5.2%"
              changeType="increase"
              period="so với tháng trước"
              icon={<BarChart3 className="h-5 w-5 text-blue-500" />}
              color="blue"
            />
            <MetricCustomerCard
              title="Tỷ lệ giữ chân"
              value="93%"
              change="+2.1%"
              changeType="increase"
              period="so với tháng trước"
              icon={<Heart className="h-5 w-5 text-pink-500" />}
              color="pink"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StatusCard
              title="Phân bố theo trạng thái"
              items={[
                { label: 'Hoạt động', value: 6, percentage: 42.9, color: 'green', icon: <CheckCircle className="h-4 w-4" /> },
                { label: 'Có nguy cơ', value: 2, percentage: 14.3, color: 'yellow', icon: <AlertTriangle className="h-4 w-4" /> },
                { label: 'Không hoạt động', value: 2, percentage: 14.3, color: 'blue', icon: <Pause className="h-4 w-4" /> },
                { label: 'Đã rời bỏ', value: 1, percentage: 7.1, color: 'red', icon: <XCircle className="h-4 w-4" /> },
                { label: 'Ngủ đông', value: 1, percentage: 7.1, color: 'gray', icon: <Activity className="h-4 w-4" /> },
              ]}
            />
            <StatusCard
              title="Phân bố theo loại khách hàng"
              items={[
                { label: 'Kim cương', value: 2, percentage: 14.3, color: 'cyan', icon: <Award className="h-4 w-4" /> },
                { label: 'Vàng', value: 2, percentage: 14.3, color: 'yellow', icon: <Star className="h-4 w-4" /> },
                { label: 'Bạc', value: 3, percentage: 21.4, color: 'gray', icon: <Shield className="h-4 w-4" /> },
                { label: 'Đồng', value: 2, percentage: 14.3, color: 'orange', icon: <Award className="h-4 w-4" /> },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ScoreCard
              title="Điểm tương tác"
              score={59}
              subtitle="điểm trung bình / 100"
              breakdown={[
                { label: 'Cao (80-100)', value: '4 KH', color: 'green' },
                { label: 'Trung bình (50-79)', value: '4 KH', color: 'yellow' },
                { label: 'Thấp (<50)', value: '6 KH', color: 'red' },
              ]}
              icon={<TrendingUp className="h-6 w-6 text-blue-500" />}
            />
            <ScoreCard
              title="Rủi ro Churn"
              score={42}
              subtitle="rủi ro trung bình"
              breakdown={[
                { label: 'Cao (>70%)', value: '4 KH', color: 'red' },
                { label: 'Trung bình (30-70%)', value: '2 KH', color: 'yellow' },
                { label: 'Thấp (<30%)', value: '8 KH', color: 'green' },
              ]}
              icon={<AlertTriangle className="h-6 w-6 text-red-500" />}
              scoreColor="red"
            />
            <ScoreCard
              title="Điểm trung thành"
              score={878}
              subtitle="điểm trung bình"
              breakdown={[
                { label: 'Platinum (>2000)', value: '2 KH', color: 'purple' },
                { label: 'Gold (1000-2000)', value: '3 KH', color: 'yellow' },
                { label: 'Silver (<1000)', value: '9 KH', color: 'gray' },
              ]}
              icon={<Star className="h-6 w-6 text-yellow-500" />}
              scoreColor="yellow"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CategoryCard
              title="Phân tích theo ngành nghề"
              items={[
                { label: 'Y tế', value: '1 KH (7.1%)', revenue: '3,200,000 VND' },
                { label: 'Xây dựng', value: '1 KH (7.1%)', revenue: '1,800,000 VND' },
                { label: 'Vận tải', value: '1 KH (7.1%)', revenue: '0 VND' },
                { label: 'Thời trang', value: '1 KH (7.1%)', revenue: '680,000 VND' },
                { label: 'Tài chính', value: '1 KH (7.1%)', revenue: '0 VND' },
                { label: 'Sản xuất', value: '1 KH (7.1%)', revenue: '800,000 VND' },
              ]}
            />
            <CategoryCard
              title="Phân tích theo khu vực"
              items={[
                { label: 'TP.HCM', value: '7 KH (50.0%)', revenue: '982,857 VND' },
                { label: 'Đà Nẵng', value: '2 KH (14.3%)', revenue: '1,000,000 VND' },
                { label: 'Hà Nội', value: '4 KH (28.6%)', revenue: '942,500 VND' },
                { label: 'Hải Phòng', value: '1 KH (7.1%)', revenue: '450,000 VND' },
              ]}
              icon={<FaMapPin className="h-5 w-5 text-blue-500" />}
            />
          </div>

          <RemarketingCard
            title="Phản hồi và Tương tác"
            items={[
              { label: 'Ưa thích Email', value: 6, percentage: 42.9, priority: 'high' },
              { label: 'Ưa thích Điện thoại', value: 4, subtitle: 'Cần xử lý ngay', priority: 'high' },
              { label: 'Ưa thích Chat', value: 2, subtitle: 'Theo dõi thường xuyên', priority: 'medium' },
              { label: 'Tương tác gần đây', value: 41, subtitle: 'Campaigns gần đây', priority: 'info', isPercentage: true },
            ]}
          />

          <RemarketingCard
            title="Thông tin Remarketing"
            items={[
              { label: 'Cần Remarketing', value: 6, percentage: 42.9, priority: 'high' },
              { label: 'Ưu tiên cao', value: 4, subtitle: 'Cần xử lý ngay', priority: 'high' },
              { label: 'Ưu tiên trung bình', value: 2, subtitle: 'Theo dõi thường xuyên', priority: 'medium' },
              { label: 'Tỷ lệ mở TB', value: 41, subtitle: 'Campaigns gần đây', priority: 'info', isPercentage: true },
            ]}
          />
        </TabsContent>

        <TabsContent value="ai" className="mt-5 space-y-5">
          <Button variant="outline" size="sm" className="text-sm">
            Bộ lọc nâng cao
          </Button>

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
                return (
                  <Card key={key} className={`border-0 shadow-sm ${stat.bgColor} shadow-md border`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xs font-medium text-gray-600 uppercase tracking-wider">
                          {stat.title}
                        </CardTitle>
                        <stat.icon className={`h-5 w-5 ${stat.color}`} />
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                      <p className="text-xs text-gray-500">{stat.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-alert-triangle w-4 h-4 text-red-600">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
                    <path d="M12 9v4"></path>
                    <path d="M12 17h.01"></path>
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-gray-900">Cảnh báo khẩn cấp</h4>
              </div>
              <div className="space-y-4">
                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-red-800">🚨 Khách hàng rủi ro cao</h5>
                    <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">4 khách hàng</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white p-2 rounded">
                      <div>
                        <span className="text-sm font-medium text-red-700">Hoàng Minh Đức</span>
                        <p className="text-xs text-red-600">136 ngày không tương tác</p>
                      </div>
                      <div className="text-right"><span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">95% rủi ro</span></div>
                    </div>
                    <div className="flex items-center justify-between bg-white p-2 rounded">
                      <div>
                        <span className="text-sm font-medium text-red-700">Lê Minh Cường</span>
                        <p className="text-xs text-red-600">54 ngày không tương tác</p>
                      </div>
                      <div className="text-right"><span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">75% rủi ro</span></div>
                    </div>
                    <div className="flex items-center justify-between bg-white p-2 rounded">
                      <div>
                        <span className="text-sm font-medium text-red-700">Phùng Thị Hương</span>
                        <p className="text-xs text-red-600">71 ngày không tương tác</p>
                      </div>
                      <div className="text-right"><span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">85% rủi ro</span></div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-red-200">
                    <p className="text-xs text-red-700 mb-2">💡 Gợi ý AI: Liên hệ ngay trong 24h để giữ chân khách hàng</p>
                    <div className="flex space-x-2">
                      <button type="button" className="text-xs bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">Gọi ngay</button>
                      <button type="button" className="text-xs border border-red-600 text-red-600 px-3 py-1 rounded hover:bg-red-50">Tạo chiến dịch</button>
                    </div>
                  </div>
                </div>
                <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-orange-800">😴 Khách hàng không hoạt động</h5>
                    <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">3 khách hàng</span>
                  </div>
                  <p className="text-xs text-orange-700 mb-2">💡 Gợi ý AI: Tạo email tự động để tái kích hoạt</p>
                  <button type="button" className="text-xs bg-orange-600 text-white px-3 py-1 rounded hover:bg-orange-700">Thiết lập email tự động</button>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-trending-up w-4 h-4 text-green-600">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                    <polyline points="16 7 22 7 22 13"></polyline>
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-gray-900">Cơ hội tăng trưởng</h4>
              </div>
              <div className="space-y-4">
                <div className="bg-green-50 border-l-4 border-green-400 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-green-800">📈 Cơ hội nâng cấp</h5>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">2 khách hàng</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white p-2 rounded">
                      <div>
                        <span className="text-sm font-medium text-green-700">Cao Minh Tâm</span>
                        <p className="text-xs text-green-600">Điểm tương tác: 82</p>
                      </div>
                      <div className="text-right"><span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">+$1,452,384 tiềm năng</span></div>
                    </div>
                    <div className="flex items-center justify-between bg-white p-2 rounded">
                      <div>
                        <span className="text-sm font-medium text-green-700">Nguyễn Thị Uyên</span>
                        <p className="text-xs text-green-600">Điểm tương tác: 88</p>
                      </div>
                      <div className="text-right"><span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">+$777,216 tiềm năng</span></div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-green-200">
                    <p className="text-xs text-green-700 mb-2">💡 Gợi ý AI: Đề xuất gói premium hoặc dịch vụ bổ sung</p>
                    <div className="flex space-x-2">
                      <button type="button" className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Tạo đề xuất</button>
                      <button type="button" className="text-xs border border-green-600 text-green-600 px-3 py-1 rounded hover:bg-green-50">Lên lịch gọi</button>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-blue-800">🎯 Cơ hội bán chéo</h5>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">13 khách hàng</span>
                  </div>
                  <p className="text-xs text-blue-700 mb-2">💡 Gợi ý AI: Khách hàng này thường mua nhiều lần, có thể quan tâm đến sản phẩm bổ sung</p>
                  <button type="button" className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Xem sản phẩm liên quan</button>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <CardTitle className="text-lg">Dự đoán xu hướng</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <h3 className="font-medium text-green-800">Dự báo doanh thu</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Tháng này</span>
                        <span className="font-medium">$4,800,211</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">3 tháng tới</span>
                        <span className="font-medium">$16,000,737</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Tăng trưởng dự kiến</span>
                        <span className="font-medium text-green-600">+24%</span>
                      </div>
                    </div>
                    <Badge className="gap-2 mt-2 w-full" variant="success">
                      🎯 AI tin tưởng 87% vào dự báo này dựa trên lịch sử giao dịch
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <h3 className="font-medium text-red-800">Dự báo churn</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Rủi ro cao</span>
                        <span className="font-medium">4 khách hàng</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Rủi ro trung bình</span>
                        <span className="font-medium">2 khách hàng</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Tỷ lệ churn dự kiến</span>
                        <span className="font-medium text-red-600">8.2%</span>
                      </div>
                    </div>
                    <Badge className="gap-2 mt-2 w-full" variant="destructive">
                      🎯 Cần thiết lập thời cơ thể giám 60% khách hàng rủi ro
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="h-4 w-4 text-blue-600" />
                      <h3 className="font-medium text-blue-800">Xu hướng tương tác</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Điểm TB hiện tại</span>
                        <span className="font-medium">59</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Dự báo sau 30 ngày</span>
                        <span className="font-medium">62</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Cải thiện dự kiến</span>
                        <span className="font-medium text-blue-600">+5%</span>
                      </div>
                    </div>
                    <Badge className="gap-2 mt-2 w-full" variant="navyBlue">
                      🎯 Chiến dịch remarketing sẽ tăng 15% tương tác
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-5">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <TextWithIcon icon="IconCalendar" title="Phân tích theo ngành" color="purple" />
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-800">Tài chính</span>
                    <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">1 khách hàng</span>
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
                  <div className="mt-2 p-2 bg-red-50 rounded"><p className="text-xs text-red-700">💡 Gợi ý: Ngành Tài chính đang có xu hướng churn cao, cần chú ý</p></div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader>
                <TextWithIcon icon="IconCalendar" title="Phân tích vòng đời khách hàng" color="purple" />
              </CardHeader>
              <CardContent>
                <ScrollArea className="max-h-80">
                  <div className="space-y-1">
                    {Array.from({ length: 5 }).fill('').map((_, index) => {
                      const key = `${index}`;
                      return (
                        <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="text-sm font-medium capitalize">Hoạt động</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">6</div>
                            <div className="text-xs text-gray-500">42.9%</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>

                <div className="mt-4 p-3 bg-blue-50 rounded">
                  <p className="text-xs text-blue-700 mb-2">🎯 Khuyến nghị AI cho tối ưu vòng đời:</p>
                  <ul className="text-xs text-blue-600 space-y-1">
                    <li>• Chuyển đổi 75% khách hàng 'new' thành 'active' trong 30 ngày</li>
                    <li>• Giảm 50% khách hàng 'at-risk' thông qua chăm sóc tích cực</li>
                    <li>• Tái kích hoạt 30% khách hàng 'dormant' qua email marketing</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <TextWithIcon icon="IconSparkles" title="Trung tâm hành động AI" color="purple" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {aiActions.map((action, index) => {
                  const key = `ai-actions-${index}`;
                  return (
                    <Card key={key} className={`border-0 ${action.bgColor}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <action.icon className={`h-6 w-6 ${action.color}`} />
                          <h3 className="font-medium">{action.title}</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{action.description}</p>
                        <Button size="sm" className="w-full">
                          {action.action}
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* <Alert className="mt-4 border-purple-200 bg-purple-50">
                <Sparkles className="h-4 w-4 text-purple-600" />
                <AlertDescription className="text-purple-800">
                  <strong>Giá trị AI mang lại:</strong>
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>• Tiết kiệm 75% thời gian phân tích</div>
                    <div>• Tăng 40% tỷ lệ giữ chân khách hàng</div>
                    <div>• Dự đoán chính xác 94.5% xu hướng</div>
                  </div>
                </AlertDescription>
              </Alert> */}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <ModalCustomer open={isOpen} onClose={onClose} />

      <ModalCustomerTier open={isOpenTier} onClose={onCloseTier} />
    </TitleWithDescription>

  );
};

export default CustomersPage;

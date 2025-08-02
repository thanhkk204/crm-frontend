import BadgeUrgent from '@/components/core-ui/badge-urgent';
import LeadActionPanel from '@/components/design/lead-action-panel';
import TextWithIcon from '@/components/design/text-with-icon';
import { IconBrain, IconCalendar, IconChevronDown, IconMail, IconPhone, IconTarget, IconTrendingUp, IconUsers } from '@tabler/icons-react';
import { ChartColumn } from 'lucide-react';

const AiInsights = () => {
  return (
    <div className="mt-8 space-y-3">

      <div className="flex items-center gap-2">
        <TextWithIcon
          title="Gợi ý từ AI"
          icon="IconBrain"
          classNameTitle="text-lg bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent font-semibold"
          classNameIcon="p-2 bg-gradient-to-r from-purple-600 to-indigo-600"
          iconProps={{ className: 'w-6 h-6 text-white animate-pulse' }}
        />
        <div className="inline-flex items-center rounded-full border px-3 py-1 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ml-3 text-xs bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-300 shadow-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
          Live AI
        </div>
      </div>
      <div className="space-y-3 mb-6">

        <LeadActionPanel
          title="Ưu tiên gọi 23 leads hot"
          textBadge="🔥 KHẨN CẤP"
          description="Dựa trên thống kê: 23 leads hot chưa liên hệ (+15% từ tuần trước). Bắt đầu với 5 leads có điểm số cao nhất."
          estimatedTime="2-3 giờ"
        />
        {/* Leads hot chưa liên hệ */}
        <div className="bg-white border border-red-200 hover:border-red-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-md">
                <IconPhone size={24} className="text-white" />
              </div>
              <div className="flex justify-center mt-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-sm font-bold text-gray-900">Ưu tiên gọi 23 leads hot</h3>
                <BadgeUrgent
                  variant="solid"
                  color="red"
                  isPulse
                >
                  🔥 KHẨN CẤP
                </BadgeUrgent>
              </div>
              <p className="text-sm text-gray-600 mb-3">Dựa trên thống kê: 23 leads hot chưa liên hệ (+15% từ tuần trước). Bắt đầu với 5 leads có điểm số cao nhất.</p>
              <div className="flex items-center gap-3 mb-3">

                {/* <div className="flex items-center space-x-1 bg-red-100 rounded-full px-2 py-1">
                <IconTarget className="w-3 h-3 text-red-600" />
                <span className="text-xs text-red-700 font-bold">23 leads</span>
              </div> */}
                <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                  <IconBrain className="w-3 h-3 text-purple-600" />
                  <span className="text-xs text-purple-700 font-bold">98% tin cậy</span>
                </div>
                <div className="flex items-center space-x-1 bg-green-100 rounded-full px-2 py-1">
                  <IconTrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700 font-bold">Impact cao</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Thời gian dự kiến:
                  <span className="font-medium">2-3 giờ</span>
                </div>
                <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 rounded-md px-3 bg-red-500 hover:bg-red-600 text-white">
                  Bắt đầu gọi
                  <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Khách hàng cần liên hệ lại */}
        <div className="bg-white border border-orange-200 hover:border-orange-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-md">
                <IconMail size={24} className="text-white" />
              </div>
              <div className="flex justify-center mt-1">
                <div className="w-2 h-2 bg-orange-500 rounded-full" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-sm font-bold text-gray-900">Follow-up 3 khách hàng quá hạn</h3>
                <BadgeUrgent
                  variant="outline"
                  color="orange"
                >
                  ⚡ ƯU TIÊN CAO
                </BadgeUrgent>
              </div>
              <p className="text-sm text-gray-600 mb-3">Trong 12 khách hàng cần follow-up, có 3 khách đã quá hạn liên hệ. Gửi email cá nhân hóa để duy trì mối quan hệ.</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center space-x-1 bg-orange-100 rounded-full px-2 py-1">
                  <IconCalendar className="w-3 h-3 text-orange-600" />
                  <span className="text-xs text-orange-700 font-bold">3 quá hạn</span>
                </div>
                <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                  <IconBrain className="w-3 h-3 text-purple-600" />
                  <span className="text-xs text-purple-700 font-bold">92% tin cậy</span>
                </div>
                <div className="flex items-center space-x-1 bg-blue-100 rounded-full px-2 py-1">
                  <IconUsers className="w-3 h-3 text-blue-600" />
                  <span className="text-xs text-blue-700 font-bold">Giữ chân KH</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Thời gian dự kiến:
                  <span className="font-medium">1 giờ</span>
                </div>
                <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 rounded-md px-3 bg-orange-500 hover:bg-orange-600 text-white">
                  Soạn email
                  <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tỷ lệ chuyển đổi */}
        <div className="bg-white border border-green-200 hover:border-green-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-md">
                <ChartColumn size={24} className="text-white" />
              </div>
              <div className="flex justify-center mt-1">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-sm font-bold text-gray-900">Tỷ lệ chuyển đổi tăng 18.5%</h3>
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/80 bg-green-100 text-green-700 border-green-300 text-xs">
                  📈 TÍCH CỰC
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">Tỷ lệ chuyển đổi tháng này đạt 18.5% (+2.3% so với tháng trước). Tập trung vào các kênh có ROI cao nhất.</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center space-x-1 bg-green-100 rounded-full px-2 py-1">
                  <IconTrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700 font-bold">+2.3%</span>
                </div>
                <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                  <IconBrain className="w-3 h-3 text-purple-600" />
                  <span className="text-xs text-purple-700 font-bold">95% tin cậy</span>
                </div>
                <div className="flex items-center space-x-1 bg-blue-100 rounded-full px-2 py-1">
                  <IconTarget className="w-3 h-3 text-blue-600" />
                  <span className="text-xs text-blue-700 font-bold">Trend tốt</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Thời gian dự kiến:
                  <span className="font-medium">30 phút</span>
                </div>
                <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border bg-background hover:text-accent-foreground h-9 rounded-md px-3 border-green-300 text-green-600 hover:bg-green-50">
                  Phân tích
                  <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Doanh thu dự kiến */}
        <div className="bg-white border border-blue-200 hover:border-blue-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                  <line x1="12" x2="12" y1="2" y2="22" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className="flex justify-center mt-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-sm font-bold text-gray-900">Doanh thu dự kiến 2.4M VNĐ</h3>
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/80 bg-blue-100 text-blue-700 border-blue-300 text-xs">
                  💰 TIẾN ĐỘ TỐT
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">Đã hoàn thành 85% mục tiêu doanh thu tháng này. Tập trung vào 5 deals lớn nhất để đạt 100% mục tiêu.</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center space-x-1 bg-blue-100 rounded-full px-2 py-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-blue-600">
                    <line x1="12" x2="12" y1="2" y2="22" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                  <span className="text-xs text-blue-700 font-bold">85% mục tiêu</span>
                </div>
                <div className="flex items-center space-x-1 bg-purple-100 rounded-full px-2 py-1">
                  <IconBrain className="w-3 h-3 text-purple-600" />
                  <span className="text-xs text-purple-700 font-bold">90% tin cậy</span>
                </div>
                <div className="flex items-center space-x-1 bg-green-100 rounded-full px-2 py-1">
                  <IconTrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-700 font-bold">On track</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Thời gian dự kiến:
                  <span className="font-medium">1 giờ</span>
                </div>
                <button type="button" className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border bg-background hover:text-accent-foreground h-9 rounded-md px-3 border-blue-300 text-blue-600 hover:bg-blue-50">
                  Xem báo cáo
                  <IconChevronDown className="w-4 h-4 ml-1 rotate-[-90deg]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Insights thông minh */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-purple-600 mr-2">
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
              <path d="M9 18h6" />
              <path d="M10 22h4" />
            </svg>
            <h5 className="text-sm font-semibold text-purple-900">Insight thông minh</h5>
          </div>
          <p className="text-sm text-purple-700">Leads từ Facebook Ads có tỷ lệ chuyển đổi cao nhất (24.3%). Nên tăng ngân sách cho kênh này.</p>
        </div>
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-4">
          <div className="flex items-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-cyan-600 mr-2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
            <h5 className="text-sm font-semibold text-cyan-900">Hiệu suất team</h5>
          </div>
          <p className="text-sm text-cyan-700">Team đang hoạt động tốt với 92% leads được liên hệ trong 24h. Duy trì nhịp độ này.</p>
        </div>
      </div>
    </div>
  );
};

export default AiInsights;

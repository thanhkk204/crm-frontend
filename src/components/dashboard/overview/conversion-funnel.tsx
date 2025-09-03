/* eslint-disable style/indent */
import FunnelStagePopover from '@/components/dashboard/overview/funnel-stage-popover';
import TextTitle from '@/components/design/text-title';
import { useDashboardFunnelQuery } from '@/generated/graphql';

// Đã bỏ period filter, API mới không hỗ trợ filter period

const ConversionFunnel = () => {
  const { data, loading, error } = useDashboardFunnelQuery();
  const stages = data?.leadAnalytic?.conversionFunnel || [];
  // API mới không có summary, chỉ có conversionFunnel (các stage) và sourceAnalytics
  // Nếu cần summary, có thể tính toán từ stages hoặc bỏ phần summary UI nếu không còn phù hợp
  // Tạm thời bỏ phần summary UI

  return (
    <div className="bg-white p-6 rounded-lg shadow overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <TextTitle className="text-base">Phễu chuyển đổi</TextTitle>
      </div>
      {loading && <div>Đang tải dữ liệu...</div>}

      {!loading && !error && (
        <>
          <div className="space-y-4 overflow-hidden">
            {stages.map((stage, index) => {
              const key = `${index}`;
              const nextStage = stages[index + 1];
              const dropoffRate = nextStage
                ? (
                  ((stage.count - nextStage.count) / stage.count)
                  * 100
                ).toFixed(1)
                : '0';

              // Sử dụng trực tiếp phần trăm của stage để tính width
              const percentage = Number(stage.percentage) || 0;
              // Width dựa trên phần trăm thực tế, không so sánh với max
              const safeWidth = Math.min(Math.max(percentage, 10), 100);
              const safeMarginLeft = Math.max((100 - safeWidth) / 2, 0);

              return (
                <FunnelStagePopover
                  key={key}
                  stage={{
                    statusLabel: stage.label,
                    formattedPercentage: `${stage.percentage}%`,
                    statusColor: '#3182ce',
                    ...stage,
                  }}
                  dropoffRate={dropoffRate}
                >
                  <div className="relative group overflow-hidden">
                    {/* Stage info */}
                    <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{
                            backgroundColor: (() => {
                              const total = stages.length;
                              const minAlpha = 0.3;
                              const maxAlpha = 0.98;
                              const blueAlpha
                                = total > 1
                                  ? maxAlpha
                                  - (index / (total - 1))
                                  * (maxAlpha - minAlpha)
                                  : maxAlpha;
                              return `rgba(37,99,235,${blueAlpha.toFixed(2)})`;
                            })(),
                          }}
                        />
                        <span className="text-sm font-medium text-gray-900 truncate">
                          {stage.label}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 flex-shrink-0">
                        <span className="text-lg font-bold text-gray-900">
                          {stage.count}
                        </span>
                        <span className="text-sm text-gray-500">
                          (
                          {stage.percentage}
                          %)
                        </span>
                        {Number.parseFloat(dropoffRate) > 0 && (
                          <span className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded whitespace-nowrap">
                            -
                            {dropoffRate}
                            %
                          </span>
                        )}
                      </div>
                    </div>
                    {/* Funnel visualization */}
                    <div className="relative w-full">
                      <div
                        className="h-12 rounded-lg shadow-sm transition-all duration-500 flex items-center justify-between px-4 group-hover:shadow-md max-w-full"
                        style={{
                          width: `${safeWidth}%`,
                          marginLeft: `${safeMarginLeft}%`,
                          // Màu dựa trên phần trăm: % cao = màu đậm, % thấp = màu nhạt
                          background: (() => {
                            // Sử dụng phần trăm thực tế để tính độ đậm của màu
                            const percentage = Number(stage.percentage) || 0;
                            // Chuyển đổi phần trăm thành alpha: 100% = 0.95, 0% = 0.2
                            const minAlpha = 0.2; // Màu nhạt nhất (khi 0%)
                            const maxAlpha = 0.95; // Màu đậm nhất (khi 100%)
                            const alpha = (percentage / 100) * (maxAlpha - minAlpha) + minAlpha;

                            // Solid color với alpha dựa trên phần trăm
                            return `rgba(37,99,235,${alpha.toFixed(2)})`;
                          })(),
                        }}
                      >
                        {/* Hiển thị text rút gọn nếu width quá nhỏ */}
                        {safeWidth < 25 ? (
                          <span className="text-white text-xs font-semibold truncate text-center flex-1">
                            {stage.percentage}
                            %/
                            {stage.count}
                          </span>
                        ) : (
                          <>
                            <span className="text-white text-sm font-semibold truncate">
                              {stage.percentage}
                              %
                            </span>
                            <span className="text-white text-xs whitespace-nowrap">
                              {stage.count}
                              {' '}
                              leads
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    {/* Dropoff indicator */}
                    {index < stages.length - 1 && (
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 z-10">
                        <div className="w-6 h-4 bg-gray-200 rounded-b-full flex items-end justify-center">
                          <div className="w-1 h-2 bg-red-400 rounded-full" />
                        </div>
                      </div>
                    )}
                  </div>
                </FunnelStagePopover>
              );
            })}
          </div>

          {/* Footer với thống kê */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              {(() => {
                // Tìm stage có status "CONVERTED"
                const convertedStage = stages.find(stage =>
                  stage.status === 'CONVERTED'
                  || stage.label?.toLowerCase().includes('chuyển đổi')
                  || stage.label?.toLowerCase().includes('converted'),
                );

                // Nếu không tìm thấy stage CONVERTED, dùng stage cuối cùng
                const finalStage = convertedStage || stages[stages.length - 1];
                const firstStage = stages[0];

                // Tính toán số liệu
                const dealsSuccess = finalStage?.count || 0;
                const conversionRate = finalStage?.percentage || 0;
                const leadsLost = (firstStage?.count || 0) - dealsSuccess;

                return (
                  <>
                    <div>
                      <div className="text-lg font-bold text-blue-600">
                        {dealsSuccess}
                      </div>
                      <div className="text-xs text-gray-500">Deals thành công</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">
                        {conversionRate}
                        %
                      </div>
                      <div className="text-xs text-gray-500">Tỷ lệ chuyển đổi</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-orange-600">
                        {leadsLost}
                      </div>
                      <div className="text-xs text-gray-500">Leads bị mất</div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ConversionFunnel;

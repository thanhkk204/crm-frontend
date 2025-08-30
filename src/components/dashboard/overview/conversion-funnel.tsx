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
            {(() => {
              // Tìm trạng thái có phần trăm cao nhất
              const maxPercentage = Math.max(
                ...stages.map(stage => Number(stage.percentage) || 0),
              );

              return stages.map((stage, index) => {
                const key = `${index}`;
                const nextStage = stages[index + 1];
                const dropoffRate = nextStage
                  ? (
                      ((stage.count - nextStage.count) / stage.count)
                      * 100
                    ).toFixed(1)
                  : '0';

                // Tính toán width dựa trên tỷ lệ so với trạng thái có phần trăm cao nhất
                const percentage = Number(stage.percentage) || 0;
                const relativeWidth
                  = maxPercentage > 0 ? (percentage / maxPercentage) * 100 : 100;
                const safeWidth = Math.min(Math.max(relativeWidth, 20), 100);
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
                            // Tạo gradient nhạt dần: item đầu blue nhiều, các item sau blue giảm dần
                            background: (() => {
                              // Số lượng stage
                              const total = stages.length;
                              // Tăng alpha: item đầu alpha ~0.98, cuối 0.3
                              const minAlpha = 0.3;
                              const maxAlpha = 0.98;
                              const blueAlpha
                                = total > 1
                                  ? maxAlpha
                                  - (index / (total - 1))
                                  * (maxAlpha - minAlpha)
                                  : maxAlpha;
                              // Blue đậm hơn: #2563eb (rgb(37,99,235))
                              const blue = `rgba(37,99,235,${blueAlpha.toFixed(2)})`;
                              return `linear-gradient(to top, #fff, ${blue})`;
                            })(),
                          }}
                        >
                          <span className="text-white text-sm font-semibold truncate">
                            {stage.percentage}
                            %
                          </span>
                          <span className="text-white text-xs whitespace-nowrap">
                            {stage.count}
                            {' '}
                            leads
                          </span>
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
              });
            })()}
          </div>
          {/* Summary đã bỏ vì API mới không trả về */}
        </>
      )}
    </div>
  );
};

export default ConversionFunnel;

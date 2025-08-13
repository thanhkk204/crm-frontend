import FunnelStagePopover from '@/components/dashboard/overview/funnel-stage-popover';
import TextTitle from '@/components/design/text-title';
import { FunnelPeriod, useGetConversionFunnelDataQuery } from '@/generated/graphql';
import { useState } from 'react';

const periodOptions = [
  { value: FunnelPeriod.LAST_7_DAYS, label: '7 ngày qua' },
  { value: FunnelPeriod.THIS_MONTH, label: 'Tháng này' },
  { value: FunnelPeriod.LAST_MONTH, label: 'Tháng trước' },
  { value: FunnelPeriod.THIS_QUARTER, label: 'Quý này' },
  { value: FunnelPeriod.THIS_YEAR, label: 'Năm này' },
  { value: FunnelPeriod.TODAY, label: 'Hôm nay' },
  { value: FunnelPeriod.YESTERDAY, label: 'Hôm qua' },
];

const ConversionFunnel = () => {
  const [period, setPeriod] = useState<FunnelPeriod>(FunnelPeriod.LAST_7_DAYS);
  const { data, loading, error } = useGetConversionFunnelDataQuery({
    variables: { period },
  });

  const stages = data?.getConversionFunnelData?.stages || [];
  const summary = data?.getConversionFunnelData?.summary;

  return (
    <div className="bg-white p-6 rounded-lg shadow overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <TextTitle className="text-base">Phễu chuyển đổi</TextTitle>
        <select
          className="border rounded px-2 py-1 text-sm"
          value={period}
          onChange={e => setPeriod(e.target.value as FunnelPeriod)}
        >
          {periodOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      {loading && <div>Đang tải dữ liệu...</div>}

      {!loading && !error && (
        <>
          <div className="space-y-4 overflow-hidden">
            {(() => {
              // Tìm trạng thái có phần trăm cao nhất
              const maxPercentage = Math.max(...stages.map(stage => Number.parseFloat(stage.formattedPercentage) || 0));

              return stages.map((stage, index) => {
                const key = `${index}`;
                const nextStage = stages[index + 1];
                const dropoffRate = nextStage ? (((stage.count - nextStage.count) / stage.count) * 100).toFixed(1) : '0';

                // Tính toán width dựa trên tỷ lệ so với trạng thái có phần trăm cao nhất
                const percentage = Number.parseFloat(stage.formattedPercentage) || 0;
                const relativeWidth = maxPercentage > 0 ? (percentage / maxPercentage) * 100 : 100;
                const safeWidth = Math.min(Math.max(relativeWidth, 20), 100);
                const safeMarginLeft = Math.max((100 - safeWidth) / 2, 0);

                return (
                  <FunnelStagePopover
                    key={key}
                    stage={stage}
                    dropoffRate={dropoffRate}
                  >
                    <div className="relative group overflow-hidden">
                      {/* Stage info */}
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: stage.statusColor }}
                          />
                          <span className="text-sm font-medium text-gray-900 truncate">{stage.statusLabel}</span>
                        </div>
                        <div className="flex items-center space-x-3 flex-shrink-0">
                          <span className="text-lg font-bold text-gray-900">{stage.count}</span>
                          <span className="text-sm text-gray-500">
                            (
                            {stage.formattedPercentage}
                            )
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
                            background: `linear-gradient(to top, #fff, ${stage.statusColor})`,
                          }}
                        >
                          <span className="text-white text-sm font-semibold truncate">
                            {stage.formattedPercentage}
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
          {/* Summary */}
          {summary && (
            <div className="grid grid-cols-3 gap-4 text-center mt-6">
              <div>
                <div className="text-lg font-bold text-blue-600">
                  {summary.successfulDeals}
                </div>
                <div className="text-xs text-gray-500">Deals thành công</div>
              </div>
              <div>
                <div className="text-lg font-bold text-green-600">
                  {summary.formattedConversionRate}
                </div>
                <div className="text-xs text-gray-500">Tỷ lệ chuyển đổi</div>
              </div>
              <div>
                <div className="text-lg font-bold text-orange-600">
                  {summary.lostLeads}
                </div>
                <div className="text-xs text-gray-500">Leads bị mất</div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ConversionFunnel;

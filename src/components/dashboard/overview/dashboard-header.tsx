import type { TimePeriod } from '@/generated/graphql';
import CircleFilled from '@/components/core-ui/circle-filled';
import CompareButton from '@/components/core-ui/compare-button';
import { SelectField } from '@/components/custom-fields/select-field';
import { Badge } from '@/components/shadcn-ui/badge';
import { Card } from '@/components/shadcn-ui/card';
import { cn } from '@/utils/cn';

type DashboardHeaderProps = {
  timePeriodOptions: { value: TimePeriod; label: string }[];
  period: TimePeriod;
  onPeriodChange: (value: TimePeriod) => void;
  showComparison: boolean;
  onShowComparisonChange: (value: boolean) => void;
  showAIInsights: boolean;
  onShowAIInsightsChange: (value: boolean) => void;
};

const DashboardHeader = ({
  timePeriodOptions,
  period,
  onPeriodChange,
  showComparison,
  onShowComparisonChange,
  showAIInsights,
  onShowAIInsightsChange,
}: DashboardHeaderProps) => {
  return (
    <Card className="flex items-center justify-between px-4 py-3 rounded-lg shadow-sm">
      <div className="flex items-center gap-4 [&>*]:w-48">
        <SelectField
          options={timePeriodOptions}
          placeholder="Thời gian"
          selected={period}
          onChangeSelected={(value: unknown) => onPeriodChange(value as TimePeriod)}
        />
        <SelectField options={[]} placeholder="Toàn bộ" />
      </div>
      <div className="flex gap-3">
        <CompareButton
          onClick={() => onShowComparisonChange(!showComparison)}
          icon="IconChartLine"
          title="So sánh"
          active={showComparison}
        />

        <div
          role="button"
          tabIndex={0}
          className="relative"
          onClick={() => {
            onShowAIInsightsChange(!showAIInsights);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              onShowAIInsightsChange(!showAIInsights);
            }
          }}
        >
          <Badge
            variant="destructive"
            className="absolute -top-1.5 -right-1.5 z-10 px-1.5 py-0.5 pointer-events-none"
          >
            4 gợi ý
          </Badge>

          <CompareButton
            icon="IconBrain"
            title="AI Phân tích thông minh"
            active={showAIInsights}
            color="purple"
            desc={(
              <div
                className={cn(
                  'flex items-center gap-1 text-xs text-current group-hover:text-purple-600 transition-colors duration-200',
                  showAIInsights && 'text-purple-700',
                )}
              >
                <CircleFilled />
                <span>Live</span>
                <span>•</span>
                <span>25 leads • 3 quá hạn • 18.5% conversion</span>
              </div>
            )}
          />
        </div>
      </div>
    </Card>
  );
};

export default DashboardHeader;

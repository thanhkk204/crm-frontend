'use client';
import type { TimePeriod } from '@/generated/graphql';
import CircleFilled from '@/components/core-ui/circle-filled';
import CompareButton from '@/components/core-ui/compare-button';
import { SelectField } from '@/components/custom-fields/select-field';
import { Badge } from '@/components/shadcn-ui/badge';
import { Card } from '@/components/shadcn-ui/card';
import { cn } from '@/utils/cn';
import { PiUsersLight } from 'react-icons/pi';

type ScopeOption = {
  label: string;
  value: string;
  subSelections?: { label: string; value: string }[];
};

type DashboardHeaderProps = {
  timePeriodOptions: { value: TimePeriod; label: string }[];
  period: TimePeriod;
  onPeriodChange: (value: TimePeriod) => void;
  showComparison: boolean;
  onShowComparisonChange: (value: boolean) => void;
  showAIInsights: boolean;
  onShowAIInsightsChange: (value: boolean) => void;
  scopeOptions: ScopeOption[];
  scope: string;
  onScopeChange: (value: string) => void;
  subScope?: string;
  onSubScopeChange?: (value: string) => void;
};

const DashboardHeader = ({
  timePeriodOptions,
  period,
  onPeriodChange,
  showComparison,
  onShowComparisonChange,
  showAIInsights,
  onShowAIInsightsChange,
  scopeOptions,
  scope,
  onScopeChange,
  subScope,
  onSubScopeChange,
}: DashboardHeaderProps) => {
  // Tìm scope option hiện tại để kiểm tra có subSelections không
  const currentScopeOption = scopeOptions.find(
    option => option.value === scope,
  );
  const hasSubSelections
    = currentScopeOption?.subSelections
      && currentScopeOption.subSelections.length > 0;
  return (
    <Card className="flex items-center justify-between px-4 py-3 rounded-lg shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 w-48">
          <span className="text-sm whitespace-nowrap">Thời gian: </span>
          <SelectField
            options={timePeriodOptions}
            placeholder="Thời gian"
            selected={period}
            onChangeSelected={(value: unknown) =>
              onPeriodChange(value as TimePeriod)}
          />
        </div>
        <div className="flex items-center gap-2">
          <PiUsersLight />
          <div className="flex items-center gap-2">
            <div className="w-48">
              <SelectField
                options={scopeOptions}
                placeholder="Toàn bộ"
                selected={scope}
                onChangeSelected={(value: unknown) =>
                  onScopeChange(value as string)}
              />
            </div>
            {hasSubSelections
              && currentScopeOption?.subSelections
              && onSubScopeChange && (
              <div className="w-48">
                <SelectField
                  options={currentScopeOption.subSelections}
                  placeholder="Chọn..."
                  selected={
                    subScope
                    || currentScopeOption.subSelections[0]?.value
                    || ''
                  }
                  onChangeSelected={(value: unknown) =>
                    onSubScopeChange(value as string)}
                />
              </div>
            )}
          </div>
        </div>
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

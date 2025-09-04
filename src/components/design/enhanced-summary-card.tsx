/* eslint-disable style/indent-binary-ops */
/* eslint-disable style/indent */
import React from 'react';

export type EnhancedSummaryCardsProps = {
  cardType?: 'revenue' | 'target' | 'growth';
  title?: string;
  value?: string | number;
  growth?: string | number;
  growthDirection?: 'up' | 'down' | 'neutral';
  isLoading?: boolean;
  empty?: boolean;
  subtitle?: string;
  completion?: string;
};

const DEFAULT_REVENUE_VALUE: string = '1,000,000,000';

const EnhancedSummaryCards: React.FC<EnhancedSummaryCardsProps> = ({
  cardType = 'revenue',
  title,
  value = DEFAULT_REVENUE_VALUE,
  growth = 0,
  growthDirection = 'up',
  isLoading = false,
  empty = false,
  subtitle,
  completion,
}) => {
  if (empty) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 opacity-60" />
    );
  }

  const cardTitle
    = cardType === 'revenue'
      ? title || 'DOANH THU HIỆN TẠI'
      : cardType === 'target'
        ? title || 'MỤC TIÊU THÁNG'
        : cardType === 'growth'
          ? title || 'TĂNG TRƯỞNG TB'
          : title;

  const cardValue = value;
  const cardGrowth = growth;

  // Color schemes for different card types
  const colorScheme
    = cardType === 'revenue'
      ? { dot: 'bg-blue-500', icon: 'text-blue-500', iconBg: 'bg-blue-50' }
      : cardType === 'target'
        ? { dot: 'bg-green-500', icon: 'text-green-500', iconBg: 'bg-green-50' }
        : {
          dot: 'bg-purple-500',
          icon: 'text-purple-500',
          iconBg: 'bg-purple-50',
        };

  const cardSub
    = subtitle
    || (cardType === 'revenue'
      ? 'so với kỳ trước'
      : cardType === 'target'
        ? completion || '206.7% hoàn thành'
        : 'Trung bình hàng ngày');

  const showGrowth = cardType === 'revenue';

  // Growth direction styling
  const getGrowthStyle = () => {
    switch (growthDirection) {
      case 'up':
        return {
          iconClass: 'text-green-500',
          textClass: 'text-green-500',
          iconPath: 'M7 11l5-5m0 0l5 5m-5-5v12', // Arrow up
        };
      case 'down':
        return {
          iconClass: 'text-red-500',
          textClass: 'text-red-500',
          iconPath: 'M17 13l-5 5m0 0l-5-5m5 5V6', // Arrow down
        };
      case 'neutral':
        return {
          iconClass: 'text-gray-500',
          textClass: 'text-gray-500',
          iconPath: 'M8 12h8', // Horizontal line
        };
      default:
        return {
          iconClass: 'text-green-500',
          textClass: 'text-green-500',
          iconPath: 'M7 11l5-5m0 0l5 5m-5-5v12',
        };
    }
  };

  const growthStyle = getGrowthStyle();

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-3 sm:mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className={`w-3 h-3 ${colorScheme.dot} rounded-full`}></div>
          <span
            className="text-gray-600 text-sm font-medium truncate"
            title={cardTitle}
          >
            {cardTitle}
          </span>
        </div>
        <div className={`p-2 ${colorScheme.iconBg} rounded-lg shrink-0`}>
          {cardType === 'revenue' && (
            <svg
              className={`w-4 h-4 ${colorScheme.icon}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          )}
          {cardType === 'target' && (
            <svg
              className={`w-4 h-4 ${colorScheme.icon}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
          {cardType === 'growth' && (
            <svg
              className={`w-4 h-4 ${colorScheme.icon}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          )}
        </div>
      </div>
      <div className="space-y-2 min-w-0">
        <div
          className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight min-w-0 truncate"
          title={isLoading ? undefined : String(cardValue)}
        >
          {isLoading ? <span className="animate-pulse">...</span> : cardValue}
        </div>
        <div className="flex items-center gap-1 flex-wrap min-w-0">
          {showGrowth && (
            <>
              <svg
                className={`w-4 h-4 ${growthStyle.iconClass}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={growthStyle.iconPath}
                />
              </svg>
              <span className={`${growthStyle.textClass} text-sm font-medium`}>
                {cardGrowth}
              </span>
              <span
                className="text-gray-500 text-sm flex-1 min-w-0 truncate"
                title={cardSub}
              >
                {cardSub}
              </span>
            </>
          )}
          {cardType === 'target' && (
            <>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span
                className="text-green-500 text-sm font-medium flex-1 min-w-0 truncate"
                title={cardSub}
              >
                {cardSub}
              </span>
            </>
          )}
          {cardType === 'growth' && (
            <span
              className="text-gray-500 text-sm flex-1 min-w-0 truncate"
              title={cardSub}
            >
              {cardSub}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnhancedSummaryCards;

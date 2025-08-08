import type { FC } from 'react';
import type { BadgeUrgentProps } from '../core-ui/badge-urgent';
import { IconBrain, IconPhone } from '@tabler/icons-react';
import BadgeUrgent from '../core-ui/badge-urgent';
import ButtonCustom from '../core-ui/button-custom';
import TextTitle from './text-title';

type LeadActionPanelProps = {
  title?: string;
  textBadge?: string;
  description?: string;
  estimatedTime?: string;
  onClickAction?: () => void;
  actionText?: string;
} & Pick<BadgeUrgentProps, 'variant' | 'color' | 'isPulse'>;

const LeadActionPanel: FC<LeadActionPanelProps> = ({ title, textBadge, description, estimatedTime, onClickAction, variant, color, isPulse, actionText = 'Bắt đầu gọi' }) => {
  return (
    <div className="bg-white border border-red-200 hover:border-red-300 rounded-xl p-4 hover:shadow-lg transition-all duration-200 group">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-md">
            <IconPhone size={24} className="text-white" />
          </div>
          <div className="flex justify-center mt-1">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <TextTitle headingLevel="h3" className="text-sm">{title}</TextTitle>
            <BadgeUrgent
              variant={variant}
              color={color}
              isPulse={isPulse}
            >
              {textBadge}
            </BadgeUrgent>
          </div>
          {description && <p className="text-sm text-gray-600 mb-3">{description}</p>}
          <div className="flex items-center gap-3 mb-3">
            <BadgeUrgent
              variant="solid"
              opacity={20}
              color="purple"
            >
              <IconBrain className="w-3 h-3" />
              98% tin cậy
            </BadgeUrgent>

            <BadgeUrgent
              variant="solid"
              opacity={20}
              color="green"
            >
              <IconBrain className="w-3 h-3" />
              Impact cao
            </BadgeUrgent>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">
              {estimatedTime && (
                <>
                  Thời gian dự kiến:
                  {' '}
                  <span className="font-medium">{estimatedTime}</span>
                </>
              )}

            </div>
            <ButtonCustom
              onClick={onClickAction}
              color={color as any}
              endIcon="IconChevronRight"
            >
              {actionText}
            </ButtonCustom>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadActionPanel;

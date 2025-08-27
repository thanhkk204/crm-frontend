/* eslint-disable style/indent */
import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as FiIcons from 'react-icons/fi';
import * as LuIcons from 'react-icons/lu';
import * as RiIcons from 'react-icons/ri';

// Icon mapping for dynamic icon rendering
export const Icons: Record<string, React.ComponentType<{ className?: string }>> = {
  ...FaIcons,
  ...FiIcons,
  ...RiIcons,
  ...LuIcons,
};

export function getIconComponent(iconName: string): React.ComponentType<{ className?: string }> | null {
  return Icons[iconName] || null;
}

// Currency formatting utility
export const formatCurrency = (amount: number | string) => {
  if (typeof amount === 'string') {
    amount = Number.parseInt(amount);
  }
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(Number(amount));
};

// Status mapping for customer status distribution
export const statusMap: Record<string, {
  label: string;
  color: string;
  textColor: string;
  iconName: string;
  iconColor: string;
}> = {
  active: {
    label: 'Hoạt động',
    color: 'bg-green-500',
    textColor: 'text-green-600',
    iconName: 'RiUserSmileFill',
    iconColor: 'text-green-500',
  },
  at_risk: {
    label: 'Có nguy cơ',
    color: 'bg-red-500',
    textColor: 'text-red-600',
    iconName: 'RiAlertFill',
    iconColor: 'text-red-500',
  },
  inactive: {
    label: 'Không hoạt động',
    color: 'bg-gray-500',
    textColor: 'text-gray-600',
    iconName: 'RiPauseCircleFill',
    iconColor: 'text-gray-400',
  },
  churned: {
    label: 'Đã rời bỏ',
    color: 'bg-orange-500',
    textColor: 'text-orange-600',
    iconName: 'RiCloseCircleFill',
    iconColor: 'text-orange-500',
  },
  dormant: {
    label: 'Ngủ đông',
    color: 'bg-yellow-500',
    textColor: 'text-yellow-600',
    iconName: 'RiMoonClearFill',
    iconColor: 'text-yellow-500',
  },
  vip: {
    label: 'VIP',
    color: 'bg-blue-500',
    textColor: 'text-blue-600',
    iconName: 'RiVipCrownFill',
    iconColor: 'text-blue-500',
  },
};

// Get status configuration with fallback
export const getStatusConfig = (status: string) => {
  const config = statusMap[status];
  if (!config) {
    return {
      label: status,
      color: '',
      textColor: '',
      icon: null,
    };
  }

  const IconComponent = getIconComponent(config.iconName);
  return {
    label: config.label,
    color: config.color,
    textColor: config.textColor,
    icon: IconComponent
      ? React.createElement(IconComponent, {
        className: `w-4 h-4 ${config.iconColor}`,
      })
      : null,
  };
};

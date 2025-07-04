import { ColorStyleType } from '@/types/color-style';

export const getColorStyle = (text?: ColorStyleType) => {
  switch (text) {
    case ColorStyleType.RED:
      return {
        border: 'border-red-500',
        bg: 'bg-red-50',
        dot: 'bg-red-500',
        text: 'text-red-900',
        subtext: 'text-red-700',
        badge: 'bg-red-100 text-red-800',
        iconBg: 'bg-red-500',
        bgFrom: 'from-red-50',
      };

    case ColorStyleType.GREEN:
      return {
        border: 'border-green-500',
        dot: 'bg-green-500',
        bg: 'bg-green-50',
        iconBg: 'bg-green-500',
        text: 'text-green-900',
        subtext: 'text-green-700',
        badge: 'bg-green-100 text-green-800',
        bgFrom: 'from-green-50',
      };
    case ColorStyleType.PURPLE:
      return {
        border: 'border-purple-500',
        dot: 'bg-purple-500',
        bg: 'bg-purple-50',
        iconBg: 'bg-purple-500',
        text: 'text-purple-900',
        subtext: 'text-purple-700',
        badge: 'bg-purple-100 text-purple-800',
        bgFrom: 'from-purple-50',

      };
    case ColorStyleType.INDIGO:
      return {
        border: 'border-indigo-500',
        dot: 'bg-indigo-500',
        bg: 'bg-indigo-50',
        iconBg: 'bg-indigo-500',
        text: 'text-indigo-900',
        subtext: 'text-indigo-700',
        badge: 'bg-indigo-100 text-indigo-800',
        bgFrom: 'from-indigo-50',

      };

    case ColorStyleType.YELLOW:
      return {
        border: 'border-yellow-500',
        dot: 'bg-yellow-500',
        bg: 'bg-yellow-50',
        iconBg: 'bg-yellow-500',
        text: 'text-yellow-900',
        subtext: 'text-yellow-700',
        badge: 'bg-yellow-100 text-yellow-800',
        bgFrom: 'from-yellow-50',

      };

    case ColorStyleType.ORANGE:
      return {
        border: 'border-orange-500',
        dot: 'bg-orange-500',
        bg: 'bg-orange-50',
        iconBg: 'bg-orange-500',
        text: 'text-orange-900',
        subtext: 'text-orange-700',
        badge: 'bg-orange-100 text-orange-800',
        bgFrom: 'from-orange-50',

      };
    case ColorStyleType.BLUE:
      return {
        border: 'border-blue-500',
        dot: 'bg-blue-500',
        bg: 'bg-blue-50',
        iconBg: 'bg-blue-500',
        text: 'text-blue-900',
        subtext: 'text-blue-700',
        badge: 'bg-blue-100 text-blue-800',
        bgFrom: 'from-blue-50',

      };
    default:
      return {};
  }
};

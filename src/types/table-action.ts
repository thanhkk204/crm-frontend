import type { ActionBaseProps } from '@/components/table-actions/action-base';

export type IActionBaseIconProps<T> = {
  values: T;
  onClick?: (values: T) => void;
} & Omit<ActionBaseProps, 'children'>;

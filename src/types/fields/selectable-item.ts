import type { AvatarType } from '../default';

export type SelectableItem<T = object> = T & {
  id: string;
  name: string;
  avatarUrl?: string;
  avatarType?: AvatarType;
  AvatarIcon?: any;
  isSelected: boolean;
  isIconInverted?: boolean;
};

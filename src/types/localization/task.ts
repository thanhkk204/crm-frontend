import type { CardUIProps } from '@/components/core-ui/card-ui';
import type { IconWapperProps } from '@/components/design/icon-wapper';
import type { IconMappingProps } from '@/components/ui/icon-mapping';

export type IOptionTasksChild = {
  label: string;
  desc?: string;
  key: string;
  border?: string;
  color?: string;
  arrDynamic?: string[];
};

export type IOptionTasks = {
  label: string;
  desc: string;
  key: string;
  options: IOptionTasksChild[];
} & Pick<IconMappingProps, 'icon'>
& Pick<CardUIProps, 'gradientForm' | 'gradientTo' | 'border'>
& Pick<IconWapperProps, 'color'>;

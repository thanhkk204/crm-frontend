import type { SelectFieldProps } from '@/components/custom-fields/select-field';
import type { PropsWithChildren, RefAttributes, SVGProps } from 'react';
import type { IOptionSelect } from './fields';

export type AvatarType = 'squared' | 'rounded' | 'icon';

export type ILocaleSupport = {
  title: string;
  logo: string;
  locale: string;
};

export type IDefaultIcon = RefAttributes<SVGSVGElement>
  & SVGProps<SVGSVGElement> & {
    size?: number;
  };

export type IPayloadParamsProps<
  T extends object = object,
  P extends object = object,
  WithChildren extends boolean = false,
> = {
  params: Promise<{ locale: string } & P>;
} & T
& (WithChildren extends true ? PropsWithChildren : object);

export type IRedirectUrl = {
  path: string;
  baseUrl: string;
};

export type IModalDefaultProps = {
  open: boolean;
  onClose?: () => void;
};

export type SelectScrollBaseProps<T extends boolean> = {
  enabled?: boolean;
  initData?: any[] | any;
} & Omit<SelectFieldProps<T>, 'options'>;

export type SelectScrollInitDataProps<T extends boolean> = {
  onCompletedLoaded?: (data: IOptionSelect[]) => void;
} & SelectScrollBaseProps<T>;

export type uploadPayload<T> = {
  idToUpdate: string;
  input: T;
};

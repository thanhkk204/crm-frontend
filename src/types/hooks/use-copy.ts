import type { IUseDisclosureReturn } from './use-disclosure';

export type IUseCopyPayload = {
  timer?: number;
};

export type IUseCopyReturn = {
  isCopy: boolean;
  handleCopy: (text: string) => void;
} & Pick<IUseDisclosureReturn, 'onOpenChange' | 'onClose'>;

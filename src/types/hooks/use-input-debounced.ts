import type { CommandInputProps } from '@/components/shadcn-ui/command';

export type useInputDebouncedPayload = Pick<CommandInputProps, 'onValueChange' | 'value'> & {
  timer?: number;
  notTrim?: boolean;
};

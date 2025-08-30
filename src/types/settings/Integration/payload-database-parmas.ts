import type { IPayloadParamsProps } from '@/types/default';

export type PayloadParamsDatabase = IPayloadParamsProps<
  object,
  { database: string },
  false
>;

export type IPayloadDatabase = { database: string };

import type { NextRequest, NextResponse } from 'next/server';

export type IPayloadDefaultRequest = {
  request: NextRequest;
  locale: string;
};

export type IHandlerRefreshToken = {
  isPageLogin?: boolean;
  response: NextResponse<unknown>;
} & IPayloadDefaultRequest;

export type ICheckRedirectResponse = {} & Pick<
  IHandlerRefreshToken,
    'isPageLogin' | 'response' | 'locale' | 'request'
>;

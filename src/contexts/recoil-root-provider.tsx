'use client';
import type { FC, PropsWithChildren } from 'react';
import { RecoilRoot } from 'recoil';

const RecoilRootProvider: FC<PropsWithChildren> = ({ children }) => {
  return (<RecoilRoot>{children}</RecoilRoot>);
};

export default RecoilRootProvider;

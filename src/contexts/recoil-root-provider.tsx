'use client';
import type { FC, PropsWithChildren } from 'react';

const RecoilRootProvider: FC<PropsWithChildren> = ({ children }) => {
  return (<>{children}</>);
};

export default RecoilRootProvider;

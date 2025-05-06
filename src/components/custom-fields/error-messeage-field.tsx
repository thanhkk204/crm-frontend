import type { FC, PropsWithChildren } from 'react';

const ErrorMessageField: FC<PropsWithChildren> = ({ children }) => {
  return <span className="text-sm text-red-500">{children}</span>;
};

export default ErrorMessageField;

import type { IPayloadParamsProps } from '@/types/default';
import type { FC } from 'react';

const LayoutObjectPlural: FC<IPayloadParamsProps<object, { namePlural: string }, true>> = async ({ children, params }) => {
  const { namePlural } = await params;
  return (
    <>
      {namePlural}
      {children}
    </>
  );
};

export default LayoutObjectPlural;

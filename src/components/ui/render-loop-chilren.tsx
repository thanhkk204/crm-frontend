import type { FC } from 'react';
import { Fragment } from 'react';

export type RenderLoopChildrenProps = {
  loading: boolean;
  children: React.ReactNode;
  renderLoading?: React.ReactNode;
  skipLoadingChildren?: boolean;
  loop?: number;
};

const RenderLoopChildren: FC<RenderLoopChildrenProps> = ({
  loading,
  children,
  renderLoading,
  skipLoadingChildren,
  loop = 6,
}) => {
  return (
    <>
      {(!loading || skipLoadingChildren) && children}

      {loading && (
        <>
          {Array.from({ length: loop })
            .fill('')
            ?.map((_, index) => {
              const key = `${index}`;
              return <Fragment key={key}>{renderLoading}</Fragment>;
            })}
        </>
      )}
    </>
  );
};

export default RenderLoopChildren;

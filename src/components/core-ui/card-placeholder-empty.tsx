import type { FC, PropsWithChildren } from 'react';
import type { RenderLoopChildrenProps } from '../ui/render-loop-chilren';
import type { EmtyCardProps } from './emty-card';
import { ScrollArea } from '../shadcn-ui/scroll-area';
import RenderLoopChildren from '../ui/render-loop-chilren';
import EmtyCard from './emty-card';

type CardPlaceholderEmptyProps = PropsWithChildren & RenderLoopChildrenProps & EmtyCardProps & {
  total?: number;
};

const CardPlaceholderEmpty: FC<CardPlaceholderEmptyProps> = ({
  children,
  loading = false,
  loop = 3,
  renderLoading,
  skipLoadingChildren = true,
  description,
  icon,
  title,
  total = 0,
}) => {
  return (
    <ScrollArea className="[&>div]:max-h-80 [&>div>div]:space-y-3">
      <RenderLoopChildren
        loading={loading}
        loop={loop}
        renderLoading={renderLoading}
        skipLoadingChildren={skipLoadingChildren}
      >
        {children}

        {total <= 0 && !loading && (
          <EmtyCard
            icon={icon}
            title={title}
            description={description}
          />
        )}
      </RenderLoopChildren>
    </ScrollArea>

  );
};

export default CardPlaceholderEmpty;

import type { FC, HTMLAttributes, JSX } from 'react';
import { cn } from '@/utils/cn';

type PaperPorps = HTMLAttributes<HTMLDivElement>;

const Paper: FC<PaperPorps> = ({ className, children, ...props }) => {
  return (<div className={cn('bg-white p-6 rounded-lg', className)} {...props}>{children}</div>);
};

Paper.displayName = 'Paper';

type PaperHeadingPorps = HTMLAttributes<HTMLDivElement> & {
  as?: keyof JSX.IntrinsicElements;
  classNameChildren?: HTMLDivElement['className'];
};

const PaperHeading: FC<PaperHeadingPorps> = ({ className, children, title, as: Tag = 'h2', classNameChildren }) => {
  return (
    <div className={cn('flex items-center justify-between gap-2 flex-wrap', className)}>
      {title && <Tag className="text-xl font-medium text-black">{title}</Tag>}
      {children && <div className={cn(classNameChildren)}>{children}</div>}

    </div>
  );
};

PaperHeading.displayName = 'PaperHeading';

const PaperItem: FC<HTMLAttributes<HTMLDivElement>> = ({ className, children, ...props }) => {
  return (
    <div className={cn('p-6 bg-white shadow-dashboard rounded-lg', className)} {...props}>
      {children}
    </div>
  );
};

PaperItem.displayName = 'PaperItem';

const PaperIconWapper: FC<HTMLAttributes<HTMLDivElement>> = ({ className, children, ...props }) => {
  return (
    <div className={cn('flex items-center justify-center bg-[#F3F6F8] rounded-full size-14 flex-shrink-0', className)} {...props}>
      {children}
    </div>
  );
};

PaperIconWapper.displayName = 'PaperIconWapper';

export { Paper, PaperHeading, PaperIconWapper, PaperItem };

import type { FC, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export type TextTitleProps = {
  headingLevel?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
} & HTMLAttributes<HTMLHeadingElement>;

const TextTitle: FC<TextTitleProps> = ({
  headingLevel: Comp = 'h3',
  className,
  children,
  ...props
}) => {
  return (
    <Comp
      className={cn('text-2xl font-bold text-gray-900', className)}
      {...props}
    >
      {children}
    </Comp>
  );
};

export default TextTitle;

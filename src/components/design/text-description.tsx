import type { FC, HTMLAttributes, JSX } from 'react';
import { cn } from '@/utils/cn';

type TextDescriptionProps = HTMLAttributes<HTMLParagraphElement> & {
  as?: keyof JSX.IntrinsicElements['p'];
};

const TextDescription: FC<TextDescriptionProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <p className={cn('text-sm text-gray-600', className)} {...props}>
      {children}
    </p>
  );
};

export default TextDescription;

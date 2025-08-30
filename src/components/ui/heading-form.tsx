import type { FC, PropsWithChildren, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type HeadingFormProps = {
  className?: string;
  classNameContent?: string;
  classNameHeading?: string;
  classNameWrapperHeading?: string;
  description?: ReactNode;
  title?: string;
  endContentHeading?: ReactNode;
} & PropsWithChildren;

const HeadingForm: FC<HeadingFormProps> = ({
  children,
  className,
  classNameContent,
  title,
  description,
  classNameHeading,
  endContentHeading,
  classNameWrapperHeading,
}) => {
  return (
    <div className={cn('space-y-5', className)}>
      <div className={cn('flex flex-col gap-1', classNameWrapperHeading)}>
        {title && (
          <h2
            className={cn(
              'text-sm font-semibold text-333333',
              classNameHeading,
            )}
          >
            {title}
          </h2>
        )}
        {description && <p className="text-sm text-gray-500">{description}</p>}
        {endContentHeading}
      </div>

      {children && <div className={cn(classNameContent)}>{children}</div>}
    </div>
  );
};

export default HeadingForm;

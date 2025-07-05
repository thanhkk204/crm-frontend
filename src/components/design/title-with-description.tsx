import type { HTMLAttributes } from 'react';
import type { TextTitleProps } from './text-title';
import { cn } from '@/utils/cn';
import TextDescription from './text-description';
import TextTitle from './text-title';

export type TitleWithDescriptionProps = {
  title?: string;
  description?: string;
  classNameHeader?: string;
} & HTMLAttributes<HTMLElement> & Pick<TextTitleProps, 'headingLevel'>;

const TitleWithDescription = ({ title, description, classNameHeader, children, headingLevel, ...props }: TitleWithDescriptionProps) => {
  return (
    <div {...props}>
      {(title || description) && (
        <div className={cn(classNameHeader)}>
          {title && (
            <TextTitle
              headingLevel={headingLevel}
              className="text-2xl font-bold text-gray-900"
            >
              {title}
            </TextTitle>
          )}
          {description && <TextDescription className="text-gray-600">{description}</TextDescription>}
        </div>
      )}
      {children}
    </div>
  );
};

export default TitleWithDescription;

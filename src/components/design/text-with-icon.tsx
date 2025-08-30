import type { FC, HTMLAttributes, ReactNode } from 'react';
import type { IconWapperProps } from './icon-wapper';
import type { TextTitleProps } from './text-title';
import type { TitleWithDescriptionProps } from './title-with-description';
import { cn } from '@/utils/cn';
import IconWapper from './icon-wapper';
import TextDescription from './text-description';
import TextTitle from './text-title';

type TextWithIconProps = Pick<
  IconWapperProps,
  'color' | 'icon' | 'rounded' | 'iconProps'
> &
Pick<TitleWithDescriptionProps, 'title' | 'description' | 'headingLevel'> & {
  childrenWrapper?: ReactNode;
  classNameIcon?: IconWapperProps['className'];
  classNameTitle?: TextTitleProps['className'];
  hiddenHeader?: boolean;
} & Pick<HTMLAttributes<HTMLDivElement>, 'className'>;

const TextWithIcon: FC<TextWithIconProps> = ({
  description,
  title,
  headingLevel = 'h3',
  childrenWrapper,
  color,
  icon,
  iconProps,
  rounded,
  classNameIcon,
  classNameTitle,
  className,
  hiddenHeader,
}) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {(icon || childrenWrapper) && (
        <IconWapper
          color={color}
          icon={icon}
          rounded={rounded ?? 'lg'}
          iconProps={{ size: 20, ...iconProps }}
          className={classNameIcon}
        >
          {childrenWrapper}
        </IconWapper>
      )}
      {!hiddenHeader && (
        <div className="flex flex-col">
          <TextTitle
            className={cn('font-semibold text-sm', classNameTitle)}
            headingLevel={headingLevel}
          >
            {title}
          </TextTitle>
          {description && <TextDescription>{description}</TextDescription>}
        </div>
      )}
    </div>
  );
};

export default TextWithIcon;

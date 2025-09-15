import type { FC, PropsWithChildren, ReactNode } from 'react';
import type { ISelectorWrapperProps } from '@/components/ui/selector';
import {
  SelectorDescription,
  SelectorTitle,
  SelectorWrapper,
  SelectorWrapperIcon,
} from '@/components/ui/selector';

type SelectorDefaultBoxProps = {
  title?: string;
  description?: string;
  icon?: ReactNode;
  selectorWrapperProps?: ISelectorWrapperProps;
} & PropsWithChildren;

const SelectorDefaultBox: FC<SelectorDefaultBoxProps> = ({
  title,
  description,
  children,
  icon,
  selectorWrapperProps,
}) => {
  return (
    <SelectorWrapper {...selectorWrapperProps}>
      <SelectorWrapperIcon>{icon}</SelectorWrapperIcon>
      <div className="flex flex-col flex-1">
        <SelectorTitle>{title}</SelectorTitle>
        <SelectorDescription>{description}</SelectorDescription>
      </div>
      {children}
    </SelectorWrapper>
  );
};

export default SelectorDefaultBox;

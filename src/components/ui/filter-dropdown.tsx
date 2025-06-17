import type { HTMLAttributes } from 'react';
import type { ButtonProps } from '../shadcn-ui/button';
import { Icon123, IconChevronRight } from '@tabler/icons-react';
import { Button } from '../shadcn-ui/button';
import IconMapping from './icon-mapping';
import { SelectorWithIcon } from './selector';

type ElementDefaultProps = { ref?: React.RefObject<HTMLDivElement | null> } & HTMLAttributes<HTMLDivElement>;

type FilterButtonProps = {} & ButtonProps & { ref?: React.RefObject<HTMLButtonElement | null> };

export const FilterDropdownButton = ({ ref, children, ...props }: FilterButtonProps) => {
  return (<Button size="sm" variant="ghost" className="h-6 gap-1" ref={ref} {...props}>{children}</Button>);
};

type FilterDropdownMenuItemProps = {
  icon?: string;
  label?: string;
  isChevron?: boolean;
} & ElementDefaultProps;

export const FilterDropdownMenuItem = ({ ref, icon, label, isChevron, ...props }: FilterDropdownMenuItemProps) => {
  return (
    <div
      className="cursor-pointer text-999999 flex items-center justify-between gap-3 w-full"
      ref={ref}
      {...props}
    >
      <SelectorWithIcon
        className="flex-1"
        icon={(
          <IconMapping
            icon={icon as any}
            size={16}
          >
            <Icon123 size={16} />
          </IconMapping>
        )}
        title={label}
      />
      {isChevron && <IconChevronRight className="text-999999" size={16} />}
    </div>
  );
};

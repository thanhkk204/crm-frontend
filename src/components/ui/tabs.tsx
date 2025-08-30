import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type TabsProps = HTMLAttributes<HTMLDivElement> & {};

const Tabs = ({ className, children, ...props }: TabsProps) => {
  return (
    <div
      className={cn('flex gap-8 border-b-[1px] px-10', className)}
      {...props}
    >
      {children}
    </div>
  );
};
Tabs.displayName = 'TabsList';

type TabItemProps = HTMLAttributes<HTMLDivElement> & {
  active?: boolean;
};

const TabItem = ({ className, children, active, ...props }: TabItemProps) => {
  return (
    <div
      className={cn(
        'flex items-center cursor-pointer justify-center w-fit p-2 relative',
        'before:transition-all before:duration-300 before:block before:absolute before:bottom-0 before:w-full before:h-[2px] before:bg-current',
        active
          ? 'text-primary'
          : 'before:scale-x-0 hover:before:scale-x-100 hover:text-primary',
      )}
      {...props}
    >
      <span className="font-medium text-current">{children}</span>
    </div>
  );
};

TabItem.displayName = 'TabItem';

export { TabItem, Tabs };

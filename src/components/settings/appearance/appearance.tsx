import type { FC, HTMLAttributes } from 'react';
import type { AppearanceItemProps } from './appearance-item';
import { cn } from '@/utils/cn';
import { IconCheck } from '@tabler/icons-react';
import AppearanceItem from './appearance-item';

type AppearanceProps = {
  color?: AppearanceItemProps['color'] | 'system';
  isChecked?: boolean;
  text?: string;
} & Omit<AppearanceItemProps, 'color' | 'className'> &
Pick<HTMLAttributes<HTMLDivElement>, 'onClick' | 'className'>;

const Appearance: FC<AppearanceProps> = ({
  color = 'light',
  className,
  isChecked,
  text,
  ...props
}) => {
  const isSystemColor = color === 'system';

  return (
    <div className={cn(className, 'w-fit')} {...props}>
      <div className={cn('relative', isSystemColor && 'flex group')}>
        {isSystemColor
          ? (
              <>
                <AppearanceItem
                  color="light"
                  className="w-20 rounded-e-none border-r-0"
                  isGroupHover
                />
                <AppearanceItem
                  color="dark"
                  className="w-20 rounded-s-none border-l-0"
                  isGroupHover
                />
              </>
            )
          : (
              <>
                <AppearanceItem color={color} />
              </>
            )}

        {isChecked && (
          <div className="bg-[#1961ed] rounded-full flex items-center justify-center size-5 text-white absolute bottom-2 right-2 z-10">
            <IconCheck size={14} />
          </div>
        )}
      </div>

      <span className="text-xs mt-2 text-666666 block font-medium">{text}</span>
    </div>
  );
};

export default Appearance;

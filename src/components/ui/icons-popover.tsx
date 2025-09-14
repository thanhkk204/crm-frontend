/* eslint-disable jsx-a11y/no-autofocus */
'use client';
import type { VariantProps } from 'class-variance-authority';
import type { FC } from 'react';
import { IconApps, icons } from '@tabler/icons-react';
import { cva } from 'class-variance-authority';
import { useCallback, useMemo, useState } from 'react';
import { SidebarIconMapping } from '@/configs/sidebar-icon-mapping';
import { cn } from '@/utils/cn';
import InputDebouncedField from '../custom-fields/text-field/input-debounced-field';
import { Popover, PopoverContent, PopoverTrigger } from '../shadcn-ui/popover';
import { ScrollArea } from '../shadcn-ui/scroll-area';
import HoverItem from './hover-item';
import IconMapping from './icon-mapping';
import { SelectorWrapperIcon } from './selector';

const convertIconKeyToLabel = (iconKey: string) =>
  iconKey.replace(/[A-Z]/g, letter => ` ${letter}`).trim();

const iconPopoverVariants = cva(
  'border rounded disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      size: {
        sm: 'size-6',
        sma: 'size-7',
        base: 'size-8',
      },
    },
    defaultVariants: {
      size: 'base',
    },
  },
);

type IconsPopoverProps = {
  selectedIconKey?: string;
  onChange?: (iconKey: string) => void;
  disabled?: boolean;
  className?: string;
} & VariantProps<typeof iconPopoverVariants>;

const IconsPopover: FC<IconsPopoverProps> = ({
  size,
  selectedIconKey,
  onChange,
  disabled,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchString, setSearchString] = useState('');

  const matchingSearchIconKeys = useMemo(() => {
    if (icons == null) {
      return [];
    }
    const scoreIconMatch = (iconKey: string, searchString: string) => {
      const iconLabel = convertIconKeyToLabel(iconKey)
        .toLowerCase()
        .replace('icon ', '')
        .replace(/\s/g, '');

      const searchLower = searchString
        .toLowerCase()
        .trimEnd()
        .replace(/\s/g, '');

      if (iconKey === searchString || iconLabel === searchString) {
        return 100;
      }
      if (
        iconKey.startsWith(searchLower)
        || iconLabel.startsWith(searchLower)
      ) {
        return 75;
      }
      if (iconKey.includes(searchLower) || iconLabel.includes(searchLower)) {
        return 50;
      }

      return 0;
    };
    const scoredIcons = Object.keys(SidebarIconMapping).map(iconKey => ({
      iconKey,
      score: scoreIconMatch(iconKey, searchString),
    }));

    const filteredAndSortedIconKeys = scoredIcons
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ iconKey }) => iconKey);

    const isSelectedIconMatchingFilter
      = selectedIconKey && filteredAndSortedIconKeys.includes(selectedIconKey);

    return isSelectedIconMatchingFilter
      ? [
          selectedIconKey,
          ...filteredAndSortedIconKeys.filter(
            iconKey => iconKey !== selectedIconKey,
          ),
        ].slice(0, 25)
      : filteredAndSortedIconKeys.slice(0, 25);
  }, [searchString, selectedIconKey]);

  const handleChange = useCallback(
    (iconKey: string) => {
      onChange?.(iconKey);
      setIsOpen(false);
    },
    [onChange],
  );

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger disabled={disabled} asChild>
        <div>
          <SelectorWrapperIcon
            className={cn(
              iconPopoverVariants({ size, className }),
              disabled ? 'cursor-default' : 'cursor-pointer hover:bg-0000000a',
            )}
          >
            <IconMapping icon={selectedIconKey as any} size={16}>
              <IconApps size={16} />
            </IconMapping>
          </SelectorWrapperIcon>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-44 p-0" align="end">
        <InputDebouncedField
          value={searchString}
          onValueChange={(value) => {
            setSearchString(value);
          }}
          autoFocus
          className="h-8 border-0 border-b rounded-none text-sm"
          placeholder="Search icon"
        />
        <ScrollArea className="max-h-48 p-1">
          <div className="grid grid-cols-5 gap-[2px]">
            {matchingSearchIconKeys?.map((iconKey) => {
              const active = selectedIconKey === iconKey;
              return (
                <HoverItem
                  key={iconKey}
                  className={cn(
                    'w-fit rounded flex-shrink-0',
                    active
                      ? 'bg-00000014 hover:bg-00000014 text-charcoal-blue'
                      : 'text-666666',
                  )}
                  onClick={() => handleChange?.(iconKey)}
                >
                  <IconMapping icon={iconKey as any} size={16} />
                </HoverItem>
              );
            })}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default IconsPopover;

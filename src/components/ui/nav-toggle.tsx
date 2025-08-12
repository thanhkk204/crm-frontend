'use client';
import type { FC } from 'react';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { cn } from '@/utils/cn';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import HoverItem from './hover-item';

type NavToggleProps = {
  disabled?: boolean;
  className?: string;
};

const NavToggle: FC<NavToggleProps> = ({ disabled, className }) => {
  const { handleToggle, isCollapsed } = useSidebarToggle();

  const handleNavToggle = () => {
    handleToggle();
  };

  return (
    <HoverItem
      className={cn(
        'text-2xl select-none',
        disabled ? 'cursor-default' : 'cursor-pointer',
        className,
      )}
      disabled={disabled}
      onClick={handleNavToggle}
    >
      {isCollapsed && <IconChevronLeft />}
      {!isCollapsed && <IconChevronRight />}
    </HoverItem>
  );
};

export default NavToggle;

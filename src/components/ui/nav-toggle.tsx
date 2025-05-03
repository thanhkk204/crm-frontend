'use client';
import type { FC } from 'react';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { cn } from '@/utils/cn';
import { AlignJustify, AlignLeft } from 'lucide-react';
import HoverItem from './hover-item';

type NavToggleProps = {
  disabled?: boolean;
};

const NavToggle: FC<NavToggleProps> = ({ disabled }) => {
  const { handleToggle, isCollapsed } = useSidebarToggle();

  const handleNavToggle = () => {
    handleToggle();
  };

  return (
    <HoverItem
      className={cn(
        'text-2xl select-none max-lg:block hidden',
        disabled ? 'cursor-default' : 'cursor-pointer',
      )}
      disabled={disabled}
      onClick={handleNavToggle}
    >
      {isCollapsed && <AlignJustify />}
      {!isCollapsed && <AlignLeft />}
    </HoverItem>
  );
};

export default NavToggle;

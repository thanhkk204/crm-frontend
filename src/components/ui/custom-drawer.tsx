'use client';

import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import React, {
  createContext,
  use,
  useCallback,
  useMemo,
  useState,
} from 'react';

type DrawerPosition = 'right' | 'left' | 'top' | 'bottom';

type DrawerContextType = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  position: DrawerPosition;
};

const DrawerContext = createContext<DrawerContextType | undefined>(undefined);

const useDrawer = () => {
  const context = use(DrawerContext);
  if (!context) {
    throw new Error('useDrawer must be used within a DrawerProvider');
  }
  return context;
};

type CustomDrawerProps = {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  position?: DrawerPosition;
};

export function CustomDrawer({
  children,
  open = false,
  onOpenChange,
  position = 'right',
}: CustomDrawerProps) {
  const [isOpen, setIsOpen] = useState(open);

  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      setIsOpen(newOpen);
      onOpenChange?.(newOpen);
    },
    [onOpenChange],
  );

  // Use a ref to track the previous open value to avoid setting state in useEffect
  const prevOpenRef = React.useRef(open);

  if (prevOpenRef.current !== open) {
    prevOpenRef.current = open;
    if (isOpen !== open) {
      setIsOpen(open);
    }
  }

  const contextValue = useMemo(
    () => ({
      isOpen,
      setIsOpen: handleOpenChange,
      position,
    }),
    [isOpen, handleOpenChange, position],
  );

  return <DrawerContext value={contextValue}>{children}</DrawerContext>;
}

type DrawerOverlayProps = {
  className?: string;
};

export function DrawerOverlay({ className }: DrawerOverlayProps) {
  const { isOpen, setIsOpen } = useDrawer();

  if (!isOpen) {
    return null;
  }

  const handleOverlayClick = () => setIsOpen(false);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div
      className={cn(
        'fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ease-in-out cursor-pointer',
        isOpen ? 'opacity-100' : 'opacity-0',
        className,
      )}
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Close drawer"
    />
  );
}

type DrawerContentProps = {
  children: ReactNode;
  className?: string;
  width?: string;
  height?: string;
};

export function DrawerContent({
  children,
  className,
  width = '384px', // w-96 equivalent
  height = '100vh',
}: DrawerContentProps) {
  const { isOpen, position } = useDrawer();

  const getPositionClasses = () => {
    switch (position) {
      case 'right':
        return {
          base: 'top-0 bottom-0 right-0',
          width,
          height: '100vh',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        };
      case 'left':
        return {
          base: 'top-0 bottom-0 left-0',
          width,
          height: '100vh',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        };
      case 'top':
        return {
          base: 'top-0 left-0 right-0',
          width: '100vw',
          height,
          transform: isOpen ? 'translateY(0)' : 'translateY(-100%)',
        };
      case 'bottom':
        return {
          base: 'bottom-0 left-0 right-0',
          width: '100vw',
          height,
          transform: isOpen ? 'translateY(0)' : 'translateY(100%)',
        };
      default:
        return {
          base: 'top-0 bottom-0 right-0',
          width,
          height: '100vh',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        };
    }
  };

  const positionStyles = getPositionClasses();

  return (
    <div
      className={cn(
        'fixed z-50 bg-white shadow-xl transition-transform duration-300 ease-in-out border-l border-gray-200',
        positionStyles.base,
        className,
      )}
      style={{
        width: positionStyles.width,
        height: positionStyles.height,
        transform: positionStyles.transform,
      }}
    >
      {children}
    </div>
  );
}

type DrawerHeaderProps = {
  children: ReactNode;
  className?: string;
};

export function DrawerHeader({ children, className }: DrawerHeaderProps) {
  return <div className={cn('border-b p-4', className)}>{children}</div>;
}

type DrawerTitleProps = {
  children: ReactNode;
  className?: string;
};

export function DrawerTitle({ children, className }: DrawerTitleProps) {
  return (
    <h2 className={cn('text-lg font-semibold text-gray-900', className)}>
      {children}
    </h2>
  );
}

type DrawerDescriptionProps = {
  children: ReactNode;
  className?: string;
};

export function DrawerDescription({
  children,
  className,
}: DrawerDescriptionProps) {
  return (
    <p className={cn('text-sm text-gray-600 mt-1', className)}>{children}</p>
  );
}

type DrawerBodyProps = {
  children: ReactNode;
  className?: string;
};

export function DrawerBody({ children, className }: DrawerBodyProps) {
  return (
    <div className={cn('flex-1 p-4 overflow-y-auto', className)}>
      {children}
    </div>
  );
}

type DrawerFooterProps = {
  children: ReactNode;
  className?: string;
};

export function DrawerFooter({ children, className }: DrawerFooterProps) {
  return <div className={cn('border-t p-4', className)}>{children}</div>;
}

type DrawerCloseProps = {
  children: ReactNode;
  className?: string;
  asChild?: boolean;
};

export function DrawerClose({
  children,
  className,
  asChild = false,
}: DrawerCloseProps) {
  const { setIsOpen } = useDrawer();
  if (
    asChild
    && typeof children === 'object'
    && children !== null
    && 'type' in children
  ) {
    // Type-safe handling of React elements
    const child = children as React.ReactElement<any>;
    const childProps = child.props || {};

    // eslint-disable-next-line react/no-clone-element
    return React.cloneElement(child, {
      ...childProps,
      className: cn(childProps.className, className),
      onClick: (e: React.MouseEvent) => {
        if (typeof childProps.onClick === 'function') {
          childProps.onClick(e);
        }
        setIsOpen(false);
      },
    });
  }

  return (
    <button
      type="button"
      className={cn(className)}
      onClick={() => setIsOpen(false)}
    >
      {children}
    </button>
  );
}

// All components are exported individually above
export { CustomDrawer as Drawer };

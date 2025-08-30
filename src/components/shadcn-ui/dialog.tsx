/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cva } from 'class-variance-authority';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Portal } from '../ui/portal';
import { Button } from './button';
import { ScrollArea } from './scroll-area';

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

type NonModalDialogProps = {
  hiddenOverlay?: boolean;
  disabled?: boolean;
} & React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;

const NonModalDialog = ({
  children,
  defaultOpen,
  onOpenChange,
  open,
  hiddenOverlay,
  disabled,
  ...props
}: NonModalDialogProps) => {
  const newOpen = open ?? !!defaultOpen;
  return (
    <DialogPrimitive.Root
      {...props}
      modal={false}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      {children}

      {newOpen && !hiddenOverlay && (
        <Portal>
          <div
            onClick={() => !disabled && onOpenChange?.(false)}
            data-state={newOpen ? 'open' : 'closed'}
            className="fixed inset-0 z-40 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          >
          </div>
        </Portal>
      )}
    </DialogPrimitive.Root>
  );
};
NonModalDialog.displayName = 'NonModalDialog';

const DialogOverlay = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay> & {
  ref?: React.RefObject<React.ComponentRef<
    typeof DialogPrimitive.Overlay
  > | null>;
}) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className,
    )}
    {...props}
  />
);
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const dialogContentVariants = cva(
  'fixed left-[50%] top-[50%] z-[60] grid w-full translate-x-[-50%] translate-y-[-50%] border bg-background shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg max-sm:w-[95%]',
  {
    variants: {
      size: {
        'default': 'max-w-lg',
        'sm': 'max-w-sm',
        'md': 'max-w-md',
        'lg': 'max-w-lg',
        'xl': 'max-w-xl',
        '2xl': 'max-w-2xl',
        '3xl': 'max-w-3xl max-780:max-w-2xl max-690:max-w-xl',
        '4xl': 'max-w-4xl',
        '5xl': 'max-w-5xl',
        '6xl': 'max-w-6xl',
        '7xl': 'max-w-7xl',
      },
    },
    defaultVariants: {
      size: '3xl',
    },
  },
);

type DialogContentProps = {
  isLoading?: boolean;
  hiddentClose?: boolean;
} & React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> &
VariantProps<typeof dialogContentVariants>;

const DialogContent = ({
  ref,
  className,
  children,
  isLoading,
  size,
  hiddentClose,
  ...props
}: DialogContentProps & {
  ref?: React.RefObject<React.ComponentRef<
    typeof DialogPrimitive.Content
  > | null>;
}) => {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          dialogContentVariants({ size, className }),
          'flex flex-col max-h-[90dvh] custom_scroll rounded-lg',
        )}
        aria-describedby={undefined}
        {...props}
      >
        {children}

        {!hiddentClose && (
          <DialogPrimitive.Close
            asChild
            className="absolute z-[11] right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <Button
              type="button"
              size="icon"
              className="rounded-full"
              variant="ghost"
            >
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </Button>
          </DialogPrimitive.Close>
        )}

        {isLoading && (
          <div className="absolute inset-0 bg-gray-200/60 sm:rounded-lg flex items-center justify-center z-10">
            <div className="border-[2px] rounded-full border-gray-200 shadow-sm">
              {/* <LoadingIcon isSpin className="text-blue-500" /> */}
            </div>
          </div>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
};
DialogContent.displayName = DialogPrimitive.Content.displayName;

type DialogBodyProps = {
  className?: string;
  onScrollCapture?: React.UIEventHandler<HTMLDivElement>;
} & React.PropsWithChildren;

const DialogBody = ({
  ref,
  children,
  className,
  ...props
}: DialogBodyProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
  return (
    <ScrollArea
      ref={ref}
      className={cn(
        'flex-1 flex flex-col [&>:nth-child(2)]:p-6 [&>:nth-child(2)>div]:!block',
        className,
      )}
      {...props}
    >
      {children}
    </ScrollArea>
  );
};

DialogBody.displayName = 'DialogBody';

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col space-y-1.5 text-center sm:text-left p-6 border-b-[1px] z-10',
      className,
    )}
    {...props}
  />
);
DialogHeader.displayName = 'DialogHeader';

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex justify-end space-x-2 p-6 border-t-[1px] z-10',
      className,
    )}
    {...props}
  />
);
DialogFooter.displayName = 'DialogFooter';

const DialogTitle = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title> & {
  ref?: React.RefObject<React.ComponentRef<
    typeof DialogPrimitive.Title
  > | null>;
}) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      'text-lg font-semibold leading-none tracking-tight',
      className,
    )}
    {...props}
  />
);
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description> & {
  ref?: React.RefObject<React.ComponentRef<
    typeof DialogPrimitive.Description
  > | null>;
}) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
);
DialogDescription.displayName = DialogPrimitive.Description.displayName;

type DialogControlProps = {
  isLoading?: boolean;
  formId?: string;
  handleClose?: () => void;
  isUpdateText?: boolean;
  disabled?: boolean;
  hiddenSubmit?: boolean;
  onlySave?: boolean;
} & Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>;

const DialogControl = ({
  isLoading,
  formId,
  handleClose,
  isUpdateText,
  className,
  disabled,
  hiddenSubmit,
  onlySave,
  ...props
}: DialogControlProps) => {
  const t = useTranslations();

  return (
    <DialogFooter className={cn('!space-x-0 gap-2', className)} {...props}>
      <Button
        variant="outline"
        color="danger"
        disabled={isLoading}
        onClick={handleClose}
      >
        {t('form_action.cancel' as any)}
      </Button>
      {!hiddenSubmit && (
        <Button
          type="submit"
          disabled={isLoading}
          // isLoading={disabled !== undefined ? undefined : isLoading}
          form={formId}
          className="button-blue"
        >
          {t(
            isUpdateText ? 'form_action.update' : ('form_action.agree' as any),
          )}
        </Button>
      )}
      {onlySave && (
        <Button disabled={disabled} color="primary" onClick={handleClose}>
          {t('form_action.save' as any)}
        </Button>
      )}
    </DialogFooter>
  );
};
DialogControl.displayName = 'DialogControl';

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogControl,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  NonModalDialog,
};

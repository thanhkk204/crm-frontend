'use client';
import type { IModalDefaultProps } from '@/types/default';
import type { FC, ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../../shadcn-ui/alert-dialog';

export type ModalConfirmProps = {
  title?: string;
  body?: ReactNode;
  onSubmit?: (stopFetching: () => void) => void;
  onCancel?: () => Promise<void>;
  isPending?: boolean;
} & IModalDefaultProps;

const ModalConfirm: FC<ModalConfirmProps> = ({
  open,
  onClose,
  title = 'partial.notification',
  body = 'partial.confirm_delete_item',
  onSubmit,
  onCancel,
}) => {
  const t = useTranslations();
  const [isFetching, setIsFetching] = useState(false);

  const handleClose = () => {
    if (isFetching) {
      return;
    }
    onClose?.();
    onCancel?.();
  };

  const stopFetching = () => {
    setIsFetching(false);
    onClose?.();
  };

  const handleSubmit = () => {
    if (isFetching) {
      return;
    }
    setIsFetching(true);
    onSubmit?.(stopFetching);
  };

  return (
    <AlertDialog open={open} onOpenChange={handleClose}>
      <AlertDialogContent className="rounded-lg max-530:max-w-[95%]">
        <AlertDialogHeader>
          <AlertDialogTitle>{t(`${title}` as any)}</AlertDialogTitle>
          <AlertDialogDescription>{t(`${body}` as any)}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row [&>*]:mt-0 max-sm:justify-center max-sm:gap-2 max-sm:space-x-0 max-sm:[&>*]:w-1/2 items-center">
          <AlertDialogCancel disabled={isFetching} onClick={handleClose}>
            {t('form_action.cancel' as any)}
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isFetching}
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              handleSubmit();
              e.preventDefault();
            }}
          >
            {t('form_action.agree' as any)}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ModalConfirm;

'use client';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';

type ModalActionDeleteProps = {
  title?: string;
  description?: string;
  textButton?: string;
  onConfirm?: () => void;
  onClose?: () => void;
} & IModalDefaultProps;

const ModalActionDelete: FC<ModalActionDeleteProps> = ({
  open,
  onClose,
  description,
  textButton,
  title,
  onConfirm,
}) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent size="sm" hiddentClose>
        <DialogHeader className="border-b-0 pb-0">
          <DialogTitle className="text-center">{title}</DialogTitle>
          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogBody className="[&>div>*]:space-y-2">
          <InputField placeholder="tim@apple.dev" />
          <Button variant="outline" className="w-full" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="outline"
            disabled
            className="border-red-500 text-red-500 hover:text-red-500 hover:bg-red-500/10 w-full"
            onClick={onConfirm}
          >
            {textButton}
          </Button>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
};

export default ModalActionDelete;

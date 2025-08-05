import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import { DialogBody, DialogContent, DialogControl, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { useCallback } from 'react';

type ModalUploadKnowledgeProps = {} & IModalDefaultProps;

const ModalUploadKnowledge: FC<ModalUploadKnowledgeProps> = ({ open, onClose }) => {
  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);
  return (
    <NonModalDialog
      open={open}
      onOpenChange={handleClose}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm kho kiến thức</DialogTitle>
        </DialogHeader>

        <DialogBody></DialogBody>

        <DialogControl />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalUploadKnowledge;

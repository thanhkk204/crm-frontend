'use client';
import ButtonActionConnectFacebook from '@/components/button-actions/button-action-connect-facebook';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Paper } from '@/components/ui/paper';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import dynamic from 'next/dynamic';

const ModalSettingFacebook = dynamic(() => import('@/components/modal/facebook/modal-setting-facebook'), { ssr: false });

const FacebookPage = () => {
  const { isOpen, onClose, onOpen } = useDisclosure();

  return (
    <div className="p-4 space-y-5">
      <div className="flex items-center gap-2 justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          Facebook
        </h2>
        <div className="flex items-center gap-3">
          <Button onClick={onOpen}>Cài đặt</Button>
          <ButtonActionConnectFacebook />
        </div>
      </div>

      <Paper>
        <ReactTableGridCustom columns={[]} data={[]} />
      </Paper>

      <ModalSettingFacebook open={isOpen} onClose={onClose} />
    </div>
  );
};

export default FacebookPage;

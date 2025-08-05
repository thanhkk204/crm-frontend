'use client';
import ButtonCustom from '@/components/core-ui/button-custom';
import CardUI from '@/components/core-ui/card-ui';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalConfigProvider from '@/components/modal/chatbot/modal-config-provider';
import { Card } from '@/components/shadcn-ui/card';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import { useGetAiProvidersQuery, useUpdateAiProviderMutation } from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useCallback } from 'react';

const ChatbotProvidersPage = () => {
  const { data, loading, refetch } = useGetAiProvidersQuery();
  const { isOpen, onClose, onOpen } = useDisclosure();
  const [updateAiProvider, { loading: loadingUpdate }] = useUpdateAiProviderMutation();

  const handleUpdateStatus = useCallback((id: string, isEnabled: boolean) => {
    if (loadingUpdate) {
      return;
    }
    updateAiProvider({
      variables: {
        data: {
          isEnabled: !isEnabled,
        },
        updateAiProviderId: id,
      },
    });
  }, [loadingUpdate, updateAiProvider]);

  return (
    <Card className="p-4 flex flex-col gap-4">
      <TitleWithDescription
        classNameTitle="text-base"
        title="Cấu hình nhà cung cấp"
        className="flex items-center justify-between gap-3"
      >
        <ButtonCustom color="blue" className="h-8" onClick={onOpen}>Thêm mới</ButtonCustom>
      </TitleWithDescription>

      <ScrollArea className="[&>div]:max-h-80 [&>div>div]:space-y-3">
        {data?.aiProviders?.edges?.map((item) => {
          const currentItem = item?.node;
          const isEnabled = !!currentItem?.isEnabled;
          return (
            <CardUI
              gradientForm="gray"
              key={currentItem?.id}
              className="text-sm font-medium cursor-pointer select-none flex items-center justify-between gap-5"
            >
              <span>{currentItem?.name}</span>
              <SwitchField
                checked={isEnabled}
                onClick={() => handleUpdateStatus(currentItem?.id, isEnabled)}
                disabled={loadingUpdate}
              />
            </CardUI>
          );
        })}
        {
          loading && (
            <CardUI
              gradientForm="gray"
              className="flex items-center justify-between gap-5"
            >
              <Skeleton className="h-5 flex-1 rounded-full" />
              <Skeleton className="h-5 w-10 rounded-full" />
            </CardUI>
          )
        }
      </ScrollArea>

      <ModalConfigProvider
        open={isOpen}
        onClose={onClose}
        onReload={refetch}
      />
    </Card>
  );
};

export default ChatbotProvidersPage;

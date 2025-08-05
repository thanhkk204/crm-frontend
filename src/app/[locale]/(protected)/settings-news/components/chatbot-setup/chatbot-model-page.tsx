'use client';
import ButtonCustom from '@/components/core-ui/button-custom';
import CardUI from '@/components/core-ui/card-ui';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalConfigModel from '@/components/modal/chatbot/modal-config-model';
import { Card } from '@/components/shadcn-ui/card';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import { useGetAiModelsQuery } from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';

const ChatbotModelPage = () => {
  const { data, refetch, loading } = useGetAiModelsQuery();
  const { isOpen, onClose, onOpen } = useDisclosure();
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
        {data?.aiModels?.edges?.map((item) => {
          const currentItem = item?.node;
          return (
            <CardUI
              gradientForm="gray"
              key={currentItem?.id}
              className="text-sm font-medium cursor-pointer select-none flex items-center justify-between gap-5"
            >
              <span>{currentItem?.name}</span>
            </CardUI>
          );
        })}

        {
          loading && (
            <CardUI
              gradientForm="gray"
              className="flex items-center justify-between gap-5"
            >
              <Skeleton className="h-5 w-2/3 rounded-full" />
            </CardUI>
          )
        }
      </ScrollArea>

      <ModalConfigModel
        open={isOpen}
        onClose={onClose}
        onReload={refetch}
      />
    </Card>
  );
};

export default ChatbotModelPage;

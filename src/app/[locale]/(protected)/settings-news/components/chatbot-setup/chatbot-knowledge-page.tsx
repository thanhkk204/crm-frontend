'use client';
import ButtonCustom from '@/components/core-ui/button-custom';
import CardUI from '@/components/core-ui/card-ui';
import TitleWithDescription from '@/components/design/title-with-description';
import { Card } from '@/components/shadcn-ui/card';
import { useGetKnowledgeBasesQuery } from '@/generated/graphql';

const ChatbotKnowledgePage = () => {
  const { data } = useGetKnowledgeBasesQuery();
  return (
    <Card className="p-4 flex flex-col gap-4">
      <TitleWithDescription
        classNameTitle="text-base"
        title="Kho kiến thức"
        className="flex items-center justify-between gap-3"
      >
        <ButtonCustom color="blue" className="h-8">Thêm mới</ButtonCustom>
      </TitleWithDescription>

      <div>
        {data?.knowledgeBases?.edges?.map((item) => {
          const currentItem = item?.node;
          return (
            <CardUI
              gradientForm="gray"
              key={currentItem?.id}
              className="text-sm font-medium cursor-pointer select-none space-y-1"
            >
              <TitleWithDescription
                classNameTitle="text-sm"
                title={currentItem?.name ?? ''}
                classNameHeader="[&>p]:text-xs space-y-2"
                description={currentItem?.description ?? ''}
              />
            </CardUI>
          );
        })}
      </div>
    </Card>
  );
};

export default ChatbotKnowledgePage;

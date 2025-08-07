/* eslint-disable react-dom/no-dangerously-set-innerhtml */
'use client';

import type { ChatResponseType } from '@/generated/graphql';
import type { IOptionSelect } from '@/types/fields';
import type { FC } from 'react';
import { useChatWithAgentMutation, useGetAgentChatHistoryQuery } from '@/generated/graphql';
import { randomUUID } from '@/utils/clients/functions';
import { cn } from '@/utils/cn';
import { IconArrowUp, IconEdit } from '@tabler/icons-react';
import { useCallback, useState } from 'react';
import ButtonCustom from '../core-ui/button-custom';
import InputDebouncedField from '../custom-fields/text-field/input-debounced-field';
import TextTitle from '../design/text-title';
import SelectScrollAgent from '../selects-scroll/select-scroll-agent';
import { Card } from '../shadcn-ui/card';
import { ScrollArea } from '../shadcn-ui/scroll-area';
import { Skeleton } from '../shadcn-ui/skeleton';
import HoverItem from '../ui/hover-item';
import RenderLoopChildren from '../ui/render-loop-chilren';

const AIChatTab: FC = () => {
  const [sessionId, setSessionId] = useState('');
  const [messages, setMessages] = useState<ChatResponseType[]>([]);
  const [agent, setAgent] = useState('');
  const [message, setMessage] = useState('');
  const [chatWithAI, { loading }] = useChatWithAgentMutation();
  const { data: dataHistory, loading: loadingHistory, refetch } = useGetAgentChatHistoryQuery({ skip: !agent, variables: {
    agentId: agent,
  } });
  const isDisabled = !message || !agent || loading;

  const handleChatWithAgent = useCallback(() => {
    if (isDisabled) {
      return;
    }
    setMessages((prev) => {
      const newPrev = [...prev];
      newPrev?.push({
        content: message,
        messageId: randomUUID(),
        processingTime: 0,
        role: 'user',
        sessionId: '',
      });
      return newPrev;
    });
    setMessage('');
    chatWithAI({
      variables: {
        request: {
          agentId: agent,
          message,
          ...(sessionId && { sessionId }),
        },
      },
      onCompleted: (data) => {
        const newSessionId = data?.chatWithAgent?.sessionId;
        setMessages((prev) => {
          const newPrev = [...prev];
          newPrev?.push(data?.chatWithAgent);
          return newPrev;
        });
        !sessionId && (refetch());
        setSessionId(newSessionId);
      },
    });
  }, [isDisabled, chatWithAI, message, agent, sessionId, refetch]);

  const handleNewChat = useCallback(() => {
    setMessages([]);
    setSessionId('');
  }, []);

  const handleCompletedLoaded = useCallback((options: IOptionSelect[]) => {
    const agentId = (options?.[0]?.value as string) || '';
    if (!agent && agentId) {
      setAgent(agentId);
    }
  }, [agent]);

  return (
    <Card className="grid grid-cols-[260px_1fr] h-[80dvh] overflow-hidden">
      <ScrollArea className="h-full bg-[#f9f9f9] border-r p-2">
        <div className="space-y-4">
          <HoverItem
            className="rounded-[10px] hover:bg-[#0000000a] text-charcoal-blue flex items-center gap-2"
            onClick={handleNewChat}
          >
            <IconEdit size={20} />
            <TextTitle className="text-sm text-current font-normal">New chat</TextTitle>
          </HoverItem>
          <div className="space-y-2">
            <h2 className="text-sm text-[#8f8f8f] pl-2">Chats</h2>
            <div className="space-y-1">
              <RenderLoopChildren
                skipLoadingChildren
                loading={loadingHistory}
                renderLoading={(
                  <Skeleton className="h-6" />
                )}
              >
                {dataHistory?.getAgentChatHistory?.sessions?.map((session) => {
                  const isActive = session?.id === sessionId;
                  return (
                    <HoverItem
                      key={session?.id}
                      active={isActive}
                      className={cn('p-2 rounded-[10px] text-sm', isActive ? 'bg-[#0000000f]' : 'hover:bg-[#0000000a]')}
                      onClick={() => setSessionId(session?.id)}
                    >
                      {session?.title}
                    </HoverItem>
                  );
                })}
              </RenderLoopChildren>
            </div>
          </div>
        </div>
      </ScrollArea>

      <div className="flex justify-center relative h-full">
        <SelectScrollAgent
          classWapper="absolute left-2 top-2 w-32"
          selected={agent}
          onChangeSelected={(selected) => {
            setAgent(selected as string);
          }}
          onCompletedLoaded={handleCompletedLoaded}
        />

        <div className="w-[40rem] flex flex-col py-5">
          <ScrollArea className="[&>div]:h-[calc(80dvh-110px)] [&>div]:px-2">
            <div className="space-y-7">
              {messages?.map((msg) => {
                const isUser = msg?.role === 'user';
                return (
                  <div key={msg?.messageId}>
                    {isUser && (
                      <div className={cn('flex items-center justify-end')}>
                        <div
                          className="bg-[#e9e9e980] text-[#0d0d0d] px-4 py-2 text-sm rounded-full max-w-[70%] w-fit"
                        >
                          {msg?.content}
                        </div>
                      </div>
                    )}

                    {!isUser && (
                      <div
                        className="text-sm"
                        dangerouslySetInnerHTML={{ __html: msg?.content ?? '' }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {loading && (
              <div className={cn('flex items-center justify-start')}>
                <div
                  className="bg-[#e9e9e980] text-[#0d0d0d] p-2 text-sm rounded-full max-w-[70%] w-fit"
                >
                  <div className="jumping-dots flex items-center gap-1">
                    <span className="size-1 rounded-full bg-gray-400 dot-1"></span>
                    <span className="size-1 rounded-full bg-gray-400 dot-2"></span>
                    <span className="size-1 rounded-full bg-gray-400 dot-3"></span>
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>

          <div className="flex items-center gap-2 bg-white border rounded-full flex-shrink-0 mt-5">
            <InputDebouncedField
              value={message}
              placeholder="Ask anything"
              onValueChange={value => setMessage(value)}
              className="border-0 shadow-none"
              classWapper="flex-1 ml-2"
            />
            <ButtonCustom
              color="blue"
              className="rounded-full size-9 m-1"
              disabled={isDisabled}
              onClick={handleChatWithAgent}
            >
              <IconArrowUp size={20} className="flex-shrink-0" />
            </ButtonCustom>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AIChatTab;

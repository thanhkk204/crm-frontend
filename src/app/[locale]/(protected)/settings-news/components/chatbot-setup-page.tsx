'use client';
import TitleWithDescription from '@/components/design/title-with-description';
import ChatbotAgentPage from './chatbot-setup/chatbot-agent-page';
import ChatbotAsSidebar from './chatbot-setup/chatbot-as-sidebar';
import ChatbotKnowledgePage from './chatbot-setup/chatbot-knowledge-page';
import ChatbotModelPage from './chatbot-setup/chatbot-model-page';
import ChatbotProvidersPage from './chatbot-setup/chatbot-providers-page';

const ChatbotSetupPage = () => {
  return (
    <TitleWithDescription
      title="Quản lý chatbot"
      description="Cấu hình chatbot và model AI"
      classNameTitle="text-xl"
      className="space-y-5"
    >
      <div className="grid grid-cols-2 gap-5">
        <ChatbotProvidersPage />
        <ChatbotModelPage />
        <ChatbotKnowledgePage />
        <ChatbotAgentPage />
        <ChatbotAsSidebar />
      </div>

    </TitleWithDescription>
  );
};

export default ChatbotSetupPage;

'use client';
import TitleWithDescription from '@/components/design/title-with-description';
import {
  Tabs,
  TabsContent,

  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import { useActiveTabProvider } from '@/contexts/active-tab-provider';
import AssignmentRulePage from './components/assignment-rule-page';
import ChatbotSetupPage from './components/chatbot-setup-page';
import CompanyPage from './components/company-page';
import HistoryPage from './components/history-page';
import IntegrationPage from './components/integration-page';
import ProcessPage from './components/process-page';
import SampleDataPage from './components/sample-data-page';
import UiPage from './components/ui-page';

const SettingsNews = () => {
  const { tab, handleTab } = useActiveTabProvider();

  return (
    <TitleWithDescription
      title="Cài đặt hệ thống"
      description="Quản lý cấu hình và bảo mật hệ thống CRM"
      headingLevel="h1"
    >
      <Tabs
        value={tab}
        onValueChange={handleTab}
        className="mt-5 [&>div[role=tabpanel]]:mt-6"
      >
        <TabsList className="[&>div]:px-3 w-full [&>*]:w-full">
          <TabsTrigger value="company">Công ty</TabsTrigger>
          {/* <TabsTrigger value="user">Người dùng</TabsTrigger> */}
          <TabsTrigger value="process">Quy trình</TabsTrigger>
          {/* <TabsTrigger value="security">Bảo mật</TabsTrigger> */}
          <TabsTrigger value="ui">Giao diện</TabsTrigger>
          <TabsTrigger value="integration">Tích hợp</TabsTrigger>
          <TabsTrigger value="sample-data">Mẫu dữ liệu</TabsTrigger>
          {/* <TabsTrigger value="access">Truy cập</TabsTrigger> */}
          {/* <TabsTrigger value="activity">Hoạt động</TabsTrigger> */}
          <TabsTrigger value="history">Lịch sử</TabsTrigger>
          <TabsTrigger value="chatbot-setup">Cấu hình chatbot</TabsTrigger>
          <TabsTrigger value="assignment-rule">Quy tắc gán</TabsTrigger>
        </TabsList>

        <TabsContent value="company">
          <CompanyPage />
        </TabsContent>
        {/* <TabsContent value="user">
          <UserPage />
        </TabsContent> */}
        <TabsContent value="process">
          <ProcessPage />
        </TabsContent>
        {/* <TabsContent value="security">
          <SecurityPage />
        </TabsContent> */}
        <TabsContent value="ui">
          <UiPage />
        </TabsContent>
        <TabsContent value="integration">
          <IntegrationPage />
        </TabsContent>
        {/* <TabsContent value="label">
          <LabelPage />
        </TabsContent> */}
        {/* <TabsContent value="role">
          <RolePage />
        </TabsContent> */}

        <TabsContent value="sample-data">
          <SampleDataPage />
        </TabsContent>
        {/* <TabsContent value="access">
          <AccessPage />
        </TabsContent> */}
        {/* <TabsContent value="activity">
          <ActivityPage />
        </TabsContent> */}
        <TabsContent value="history">
          <HistoryPage />
        </TabsContent>

        <TabsContent value="chatbot-setup">
          <ChatbotSetupPage />
        </TabsContent>

        <TabsContent value="assignment-rule">
          <AssignmentRulePage />
        </TabsContent>
      </Tabs>
    </TitleWithDescription>
  );
};

export default SettingsNews;

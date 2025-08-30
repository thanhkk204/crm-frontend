'use client';

import TitleWithDescription from '@/components/design/title-with-description';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import { useActiveTabProvider } from '@/contexts/active-tab-provider';
import CompanyProduct from './company/company-product';
import CompanyRole from './company/company-role';
import CompanyTeam from './company/company-team';
import DepartmentManagement from './department-management';
import EmployeeManagement from './employee-management';

const CompanyPage = () => {
  const { subTab, handleSubTab } = useActiveTabProvider();
  return (
    <TitleWithDescription
      title="Quản lý công ty"
      description="Quản lý tổng thể nhân viên, phòng ban và sản phẩm"
      classNameTitle="text-xl"
    >
      <Tabs
        value={subTab || 'employee'}
        onValueChange={handleSubTab}
        className="[&>div[role=tabpanel]]:mt-6 mt-6"
      >
        <TabsList className="[&>div]:px-3 w-full [&>*]:w-full">
          {/* <TabsTrigger value="overview">Tổng quan</TabsTrigger> */}
          <TabsTrigger value="employee">Nhân viên</TabsTrigger>
          <TabsTrigger value="department">Phòng ban</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="product">Sản phẩm</TabsTrigger>
          <TabsTrigger value="role">Vai trò</TabsTrigger>
        </TabsList>
        {/* <TabsContent value="overview">
          <div className="grid grid-cols-4 gap-4 mb-6">
            {stats.map((s, i) => {
              const key = `${i}`;
              return (
                <StatisticsCard
                  key={key}
                  suffix=""
                  title={s?.title}
                  icon={s?.icon as any}
                  value={s?.value}
                  color={s?.color}
                />
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 space-y-3">
              <TextTitle className="font-semibold text-base">Nhân viên mới nhất</TextTitle>
              <div className="flex flex-col gap-4">
                {latestEmployees.map((item, idx) => {
                  const key = `${idx}`;
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-5"
                    >
                      <UserCard
                        title={item?.name}
                        description={item?.position}
                      />

                      <BadgeStatus
                        color={item?.status?.color as any}
                      >
                        {item?.status?.label}
                      </BadgeStatus>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card className="p-4 space-y-3">
              <TextTitle className="font-semibold text-base">Sản phẩm bán chạy</TextTitle>
              <div className="flex flex-col gap-4">
                {bestSellingProducts.map((item, idx) => {
                  const key = `${idx}`;
                  return (
                    <div key={key} className="flex items-center justify-between gap-5">
                      <UserCard
                        title={item?.name}
                        description={item?.category}
                        hiddenInitials
                      />

                      <div className="text-right text-xs">
                        <div>
                          {item?.sold}
                          {' '}
                          đã bán
                        </div>
                        <div>
                          {item?.price}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </TabsContent> */}
        <TabsContent value="employee">
          <EmployeeManagement />
        </TabsContent>
        <TabsContent value="department">
          <DepartmentManagement />
        </TabsContent>
        <TabsContent value="team" className="space-y-5">
          <CompanyTeam />
        </TabsContent>
        <TabsContent value="product" className="space-y-5">
          <CompanyProduct />
        </TabsContent>
        <TabsContent value="role">
          <CompanyRole />
        </TabsContent>
      </Tabs>
    </TitleWithDescription>
  );
};

export default CompanyPage;

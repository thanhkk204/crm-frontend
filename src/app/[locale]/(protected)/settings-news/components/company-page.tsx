/* eslint-disable react-refresh/only-export-components */
'use client';
import type { DepartmentRow } from '@/components/core-ui/card-department';
import type { ProductRow } from '@/components/core-ui/card-product';
import type { TeamTableRow } from '@/configs/columns/settings';
import { CardDepartment } from '@/components/core-ui/card-department';
import { CardProduct } from '@/components/core-ui/card-product';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import { DashboardSection } from '@/components/tasks/dashboard-section';
import { columnTableEmployee, columnTableTeam } from '@/configs/columns/settings';
import { IconBuilding, IconCurrencyDollar, IconDownload, IconFilter, IconPackage, IconPlus, IconUsers } from '@tabler/icons-react';

const stats = [
  { label: 'Tổng nhân viên', value: 5, icon: <IconUsers /> },
  { label: 'Phòng ban', value: 4, icon: <IconBuilding /> },
  { label: 'Sản phẩm', value: 3, icon: <IconPackage /> },
  { label: 'Tổng doanh thu', value: '192.000.000 đ', icon: <IconCurrencyDollar /> },
];

const leftList = [
  {
    left: <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm">NVA</div>,
    center: (
      <>
        <div>Nguyễn Văn An</div>
        <div className="text-xs text-gray-500">Sales Manager</div>
      </>
    ),
    right: <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">Hoạt động</span>,
  },
  {
    left: <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm">TTB</div>,
    center: (
      <>
        <div>Trần Thị Bình</div>
        <div className="text-xs text-gray-500">Sales Director</div>
      </>
    ),
    right: <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">Hoạt động</span>,
  },
  {
    left: <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm">LMC</div>,
    center: (
      <>
        <div>Lê Minh Chánh</div>
        <div className="text-xs text-gray-500">Marketing Specialist</div>
      </>
    ),
    right: <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">Hoạt động</span>,
  },
  {
    left: <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm">PTD</div>,
    center: (
      <>
        <div>Phạm Thị Dung</div>
        <div className="text-xs text-gray-500">HR Manager</div>
      </>
    ),
    right: <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">Hoạt động</span>,
  },
  {
    left: <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-sm">HVE</div>,
    center: (
      <>
        <div>Hoàng Văn Em</div>
        <div className="text-xs text-gray-500">Junior Developer</div>
      </>
    ),
    right: <span className="text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-700">Thử việc</span>,
  },
];

const rightList = [
  {
    left: (
      <div>
        <div>CRM Pro</div>
        <div className="text-xs text-gray-500">Software</div>
      </div>
    ),
    center: <></>,
    right: (
      <div className="text-right text-xs">
        <div>45 đã bán</div>
        <div>2.000.000 đ</div>
      </div>
    ),
  },
  {
    left: (
      <div>
        <div>Marketing Suite</div>
        <div className="text-xs text-gray-500">Software</div>
      </div>
    ),
    center: <></>,
    right: (
      <div className="text-right text-xs">
        <div>28 đã bán</div>
        <div>1.500.000 đ</div>
      </div>
    ),
  },
  {
    left: (
      <div>
        <div>CRM Enterprise</div>
        <div className="text-xs text-gray-500">Software</div>
      </div>
    ),
    center: <></>,
    right: (
      <div className="text-right text-xs">
        <div>12 đã bán</div>
        <div>5.000.000 đ</div>
      </div>
    ),
  },
];

export const employeeFakeData = [
  {
    employee: {
      initials: 'NVA',
      name: 'Nguyễn Văn An',
      email: 'nguyen.van.an@company.com',
    },
    position: 'Sales Manager',
    department: 'Kinh doanh',
    startDate: '15/1/2023',
    salary: '25.000.000 đ',
    performance: 92,
    status: { label: 'Hoạt động', color: 'green' },
    actions: {},
  },
  {
    employee: {
      initials: 'TTB',
      name: 'Trần Thị Bình',
      email: 'tran.thi.binh@company.com',
    },
    position: 'Sales Director',
    department: 'Kinh doanh',
    startDate: '20/3/2022',
    salary: '35.000.000 đ',
    performance: 88,
    status: { label: 'Hoạt động', color: 'green' },
    actions: {},
  },
  {
    employee: {
      initials: 'LMC',
      name: 'Lê Minh Chánh',
      email: 'le.minh.chanh@company.com',
    },
    position: 'Marketing Specialist',
    department: 'Marketing',
    startDate: '10/6/2023',
    salary: '18.000.000 đ',
    performance: 85,
    status: { label: 'Hoạt động', color: 'green' },
    actions: {},
  },
  {
    employee: {
      initials: 'PTD',
      name: 'Phạm Thị Dung',
      email: 'pham.thi.dung@company.com',
    },
    position: 'HR Manager',
    department: 'Nhân sự',
    startDate: '5/11/2022',
    salary: '22.000.000 đ',
    performance: 90,
    status: { label: 'Hoạt động', color: 'green' },
    actions: {},
  },
  {
    employee: {
      initials: 'HVE',
      name: 'Hoàng Văn Em',
      email: 'hoang.van.em@company.com',
    },
    position: 'Junior Developer',
    department: 'Công nghệ',
    startDate: '20/1/2024',
    salary: '15.000.000 đ',
    performance: 78,
    status: { label: 'Thử việc', color: 'yellow' },
    actions: {},
  },
];

export const teamFakeData: TeamTableRow[] = [
  {
    name: 'Sales Team A',
    description: 'Nhóm bán hàng khu vực miền Bắc',
    department: 'Phòng Kinh doanh',
    leader: 'Nguyễn Văn An',
    members: 4,
    status: { label: 'Hoạt động', color: 'green' },
    createdAt: '15/1/2022',
  },
  {
    name: 'Sales Team B',
    description: 'Nhóm bán hàng khu vực miền Nam',
    department: 'Phòng Kinh doanh',
    leader: 'Trần Thị Bình',
    members: 4,
    status: { label: 'Hoạt động', color: 'green' },
    createdAt: '1/2/2022',
  },
  {
    name: 'Marketing Team',
    description: 'Nhóm marketing tổng thể',
    department: 'Phòng Marketing',
    leader: 'Lê Minh Chánh',
    members: 4,
    status: { label: 'Hoạt động', color: 'green' },
    createdAt: '1/3/2022',
  },
];

export const departmentFakeData: DepartmentRow[] = [
  {
    name: 'Phòng Kinh doanh',
    description: 'Phụ trách bán hàng và phát triển khách hàng',
    members: 8,
    leader: 'Trần Thị Bình',
    budget: '500.000.000 đ',
    status: { label: 'Hoạt động', color: 'green' },
    createdAt: '1/1/2022',
  },
  {
    name: 'Phòng Marketing',
    description: 'Phụ trách marketing và truyền thông',
    members: 4,
    leader: 'Lê Minh Chánh',
    budget: '200.000.000 đ',
    status: { label: 'Hoạt động', color: 'green' },
    createdAt: '1/1/2022',
  },
  {
    name: 'Phòng Nhân sự',
    description: 'Quản lý nhân sự và tuyển dụng',
    members: 3,
    leader: 'Phạm Thị Dung',
    budget: '150.000.000 đ',
    status: { label: 'Hoạt động', color: 'green' },
    createdAt: '1/1/2022',
  },
  {
    name: 'Phòng Công nghệ',
    description: 'Phát triển và bảo trì hệ thống',
    members: 6,
    leader: 'Hoàng Văn Em',
    budget: '300.000.000 đ',
    status: { label: 'Hoạt động', color: 'green' },
    createdAt: '1/1/2022',
  },
];

export const productFakeData: ProductRow[] = [
  {
    name: 'CRM Pro',
    description: 'Phần mềm CRM chuyên nghiệp',
    price: '2.000.000 đ',
    profit: '1.200.000 đ',
    stock: 100,
    sold: 45,
    category: 'Software',
    status: { label: 'Hoạt động', color: 'green' },
  },
  {
    name: 'Marketing Suite',
    description: 'Bộ công cụ marketing tự động',
    price: '1.500.000 đ',
    profit: '900.000 đ',
    stock: 75,
    sold: 28,
    category: 'Software',
    status: { label: 'Hoạt động', color: 'green' },
  },
  {
    name: 'CRM Enterprise',
    description: 'Phần mềm CRM doanh nghiệp',
    price: '5.000.000 đ',
    profit: '3.000.000 đ',
    stock: 50,
    sold: 12,
    category: 'Software',
    status: { label: 'Hoạt động', color: 'green' },
  },
];

const CompanyPage = () => {
  return (
    <TitleWithDescription
      title="Quản lý công ty"
      description="Quản lý tổng thể nhân viên, phòng ban và sản phẩm"
      classNameTitle="text-xl"
    >
      <Tabs defaultValue="overview" className="[&>div[role=tabpanel]]:mt-6 mt-6">
        <TabsList>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="employee">Nhân viên</TabsTrigger>
          <TabsTrigger value="department">Phòng ban</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="product">Sản phẩm</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          {/* <UserCard
            title="Thông tin công ty"
            description="Sales Manager"
          /> */}

          <DashboardSection
            stats={stats}
            leftListTitle="Nhân viên mới nhất"
            leftList={leftList}
            rightListTitle="Sản phẩm bán chạy"
            rightList={rightList}
          />
        </TabsContent>
        <TabsContent value="employee" className="space-y-5">
          <TitleWithDescription
            title="Quản lý nhân viên"
            description="Quản lý thông tin và hiệu suất nhân viên"
            className="flex items-center justify-between gap-5"
            classNameTitle="text-base"
          >
            <div className="flex items-center gap-5">
              <Button variant="outline">
                <IconDownload size={16} />
                Xuất danh sách
              </Button>

              <Button>
                <IconPlus size={16} />
                Thêm mới nhân viên
              </Button>
            </div>
          </TitleWithDescription>

          <div className="flex items-center gap-3">
            <InputFilter placeholder="Tìm kiếm nhân viên..." className="bg-white" classWapper="flex-1" />
            <Button variant="outline">
              <IconFilter size={18} />
              Bộ lọc
            </Button>
          </div>

          <ReactTableGridCustom
            data={employeeFakeData}
            columns={columnTableEmployee()}
            total={employeeFakeData?.length}
          />
        </TabsContent>
        <TabsContent value="department" className="space-y-5">
          <TitleWithDescription
            title="Quản lý phòng ban"
            description="Quản lý cấu trúc tổ chức và phòng ban"
            className="flex items-center justify-between gap-5"
            classNameTitle="text-base"
          >
            <div className="flex items-center gap-5">
              <Button>
                <IconPlus size={16} />
                Thêm phòng ban
              </Button>
            </div>
          </TitleWithDescription>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departmentFakeData.map((item, idx) => {
              const key = `${idx}`;
              return (
                <CardDepartment key={key} {...item} />
              );
            })}
          </div>
        </TabsContent>
        <TabsContent value="team" className="space-y-5">
          <TitleWithDescription
            title="Quản lý team"
            description="Quản lý các team và nhóm làm việc"
            className="flex items-center justify-between gap-5"
            classNameTitle="text-base"
          >
            <div className="flex items-center gap-5">
              <Button>
                <IconPlus size={16} />
                Tạo team mới
              </Button>
            </div>
          </TitleWithDescription>

          <ReactTableGridCustom
            data={teamFakeData}
            columns={columnTableTeam()}
            total={teamFakeData?.length}
          />

        </TabsContent>
        <TabsContent value="product" className="space-y-5">
          <TitleWithDescription
            title="Quản lý sản phẩm"
            description="Quản lý danh mục sản phẩm và dịch vụ"
            className="flex items-center justify-between gap-5"
            classNameTitle="text-base"
          >
            <div className="flex items-center gap-5">
              <Button variant="outline">
                <IconDownload size={16} />
                Xuất danh sách
              </Button>

              <Button>
                <IconPlus size={16} />
                Thêm sản phẩm
              </Button>
            </div>
          </TitleWithDescription>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {productFakeData.map((item, idx) => {
              const key = `${idx}`;
              return <CardProduct key={key} {...item} />;
            })}
          </div>
        </TabsContent>
      </Tabs>
    </TitleWithDescription>
  );
};

export default CompanyPage;

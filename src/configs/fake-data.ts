import type { WorkManagementRow } from './columns/work-management';
import { faker } from '@faker-js/faker';
import { configDashboardCeoProgress } from './dashboard';

export function createRandomProduct() {
  return {
    id: faker.string.uuid(),
    name: faker.book.title(), // before version 9.1.0, use userName()
    count: faker.number.int({
      min: 4,
      max: 40000,
    }),
    total: faker.number.int({ min: 10000, max: 99999999 }),
    rate: faker.number.int({ min: 0, max: 100 }),
  };
}

export const dataFakeProduct = faker.helpers.multiple(createRandomProduct, {
  count: 5,
});

const typeIncrement = ['increase', 'reduce'];

export const dataFakeDashboardProgress = configDashboardCeoProgress.map(
  (item) => {
    return {
      ...item,
      valueProgress: faker.number.int({ min: 0, max: 100 }),
      money: faker.number.int({ max: 99999999999 }),
      ratio: faker.number.int({ min: 0, max: 100 }),
      incrementDecrementConfig: {
        content: faker.number.int({ max: 99999999999 }),
        type: typeIncrement?.[faker?.number.int({ min: 0, max: 2 })],
      },
      isUpTreding: faker.number.int({ min: 0, max: 1 }) === 1,
    };
  },
);

export const typeCustomer = [
  {
    color: '#2DA900',
    text: 'Quan tâm',
  },
  { color: '#FFA600', text: 'Đang dùng thử' },
  { color: 'oklch(70.7% 0.165 254.624)', text: 'Khách hàng mới' },
  { color: '#00D40E', text: 'Khách hàng mới' },
];

export const sourceCustomer = ['Zalo', 'Facebook', 'Website'];

export const dataFakeCustomer = faker.helpers.multiple(
  () => {
    return {
      fullName: faker.person.fullName(),
      id: faker?.string.uuid(),
      address: faker?.location?.city(),
      phoneNumber: faker?.phone?.number({ style: 'national' }),
      email: faker?.internet.email(),
      supportName: faker.person.fullName(),
      supportEmail: faker?.internet.email(),
      supportPhone: faker?.phone?.number({ style: 'national' }),
      type: typeCustomer?.[
        faker?.number?.int({
          min: 0,
          max: typeCustomer?.length - 1,
        })
      ],
      source:
        sourceCustomer?.[
          faker?.number?.int({
            min: 0,
            max: sourceCustomer?.length - 1,
          })
        ],
      date: faker?.date?.future(),
    };
  },
  {
    count: 100,
  },
);

export function createRandomCustomerCare() {
  return {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    careCode: faker.string.alphanumeric(10),
    totalValue: faker.number.int({ min: 10000, max: 99999999 }),
    purchaseCount: faker.number.int({ min: 1, max: 100 }),
    productQuantity: faker.number.int({ min: 1, max: 500 }),
    averageValue: faker.number.float({
      min: 100,
      max: 10000,
      fractionDigits: 2,
    }),
    mostPurchasedProduct: faker.commerce.productName(),
    customerRank: faker.helpers.arrayElement(['Gold', 'Silver', 'Bronze']),
  };
}

export const dataFakeCustomerCare = faker.helpers.multiple(
  createRandomCustomerCare,
  {
    count: 20,
  },
);

export function createRandomCustomerCareTicket() {
  return {
    id: faker.string.uuid(),
    lastTransaction: 1,
    productOrServiceName: faker.commerce.productName(),
    purchaseCycle: 1,
    nextPurchasePrediction: 1,
    lastCareDate: 1,
    responseLevel: faker.helpers.arrayElement(['High', 'Medium', 'Low']),
    specialNotes: faker.lorem.sentence(),
    additionalProductRecommendations: faker.lorem.sentence(),
  };
}

export const dataFakeCustomerCareTicket = faker.helpers.multiple(
  createRandomCustomerCareTicket,
  {
    count: 20,
  },
);

export const workManagementFakeData: WorkManagementRow[] = [
  {
    name: {
      title: 'Gửi hợp đồng ORD-001',
      description: 'Gửi hợp đồng phần mềm CRM cho Công ty ABC',
    },
    category: { label: 'Đơn hàng', color: 'green' },
    related: { name: 'ORD-001', type: 'Đơn hàng' },
    assignee: { name: 'Nguyễn Văn An', team: 'Team A' },
    deadline: { date: '10/7/2025', time: '15:00', overdue: false },
    priority: 'Trung bình',
    progress: 50,
    status: { label: 'Đang làm', color: 'blue' },
    tags: [{ label: 'Hợp đồng', color: 'blue' }],
    createdAt: { date: '28/6/2025', time: '16:00', by: 'system' },
    actions: {},
  },
  {
    name: {
      title: 'Follow up lead Lê Thị Mai',
      description: 'Gọi điện follow up sau khi gửi proposal',
    },
    category: { label: 'Lead', color: 'blue' },
    related: { name: 'Lê Thị Mai', type: 'Lead', phone: '0987654325' },
    assignee: { name: 'Nguyễn Văn An', team: 'Team A' },
    deadline: { date: '2/7/2025', time: '09:30', overdue: true },
    priority: 'Trung bình',
    progress: 0,
    status: { label: 'Chưa làm', color: 'yellow' },
    tags: [
      { label: 'Follow up', color: 'blue' },
      { label: 'SME', color: 'blue' },
    ],
    createdAt: { date: '1/7/2025', time: '11:00', by: 'Lê Văn Cường' },
    actions: {},
  },
  {
    name: {
      title: 'Technical support cho order ORD-003',
      description: 'Hỗ trợ setup và training cho DEF Technology',
    },
    category: { label: 'Đơn hàng', color: 'green' },
    related: { name: 'ORD-003', type: 'Đơn hàng' },
    assignee: { name: 'Đặng Văn Giang', team: '' },
    deadline: { date: '8/7/2025', time: '10:00', overdue: true },
    priority: 'Trung bình',
    progress: 0,
    status: { label: 'Chưa làm', color: 'yellow' },
    tags: [
      { label: 'Support', color: 'blue' },
      { label: 'Training', color: 'blue' },
    ],
    createdAt: { date: '29/6/2025', time: '09:00', by: 'system' },
    actions: {},
  },
  {
    name: {
      title: 'Tư vấn upgrade cho Startup JKL',
      description: 'Thuyết trình các gói upgrade và add-ons',
    },
    category: { label: 'Khách hàng', color: 'purple' },
    related: { name: 'Startup JKL', type: 'Khách hàng', phone: '0987654328' },
    assignee: { name: 'Hoàng Văn Em', team: 'Team A' },
    deadline: { date: '12/7/2025', time: '11:00', overdue: false },
    priority: 'Trung bình',
    progress: 0,
    status: { label: 'Chưa làm', color: 'yellow' },
    tags: [
      { label: 'Upgrade', color: 'blue' },
      { label: 'Upsell', color: 'blue' },
    ],
    createdAt: { date: '1/7/2025', time: '13:30', by: 'Trần Thị Bình' },
    actions: {},
  },
  {
    name: {
      title: 'Báo giá cho Doanh nghiệp PQR',
      description: 'Chuẩn bị báo giá chi tiết cho gói Standard',
    },
    category: { label: 'Lead', color: 'blue' },
    related: { name: 'Doanh nghiệp PQR', type: 'Lead', phone: '0987654330' },
    assignee: { name: 'Trần Thị Bình', team: 'Team B' },
    deadline: { date: '4/7/2025', time: '12:00', overdue: false },
    priority: 'Trung bình',
    progress: 100,
    status: { label: 'Hoàn tất', color: 'green' },
    tags: [
      { label: 'Báo giá', color: 'blue' },
      { label: 'Standard', color: 'blue' },
    ],
    createdAt: { date: '28/6/2025', time: '10:00', by: 'Nguyễn Văn An' },
    actions: {},
  },
];

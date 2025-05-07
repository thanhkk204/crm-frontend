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

export const dataFakeDashboardProgress = configDashboardCeoProgress.map((item) => {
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
});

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

export const dataFakeCustomer = faker.helpers.multiple(() => {
  return {
    fullName: faker.person.fullName(),
    id: faker?.string.uuid(),
    address: faker?.location?.city(),
    phoneNumber: faker?.phone?.number({ style: 'national' }),
    email: faker?.internet.email(),
    supportName: faker.person.fullName(),
    supportEmail: faker?.internet.email(),
    supportPhone: faker?.phone?.number({ style: 'national' }),
    type: typeCustomer?.[faker?.number?.int({
      min: 0,
      max: typeCustomer?.length - 1,
    })],
    source: sourceCustomer?.[faker?.number?.int({
      min: 0,
      max: sourceCustomer?.length - 1,
    })],
    date: faker?.date?.future(),
  };
}, {
  count: 100,
});

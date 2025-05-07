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

export function createRandomCustomerCare() {
  return {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    careCode: faker.string.alphanumeric(10),
    totalValue: faker.number.int({ min: 10000, max: 99999999 }),
    purchaseCount: faker.number.int({ min: 1, max: 100 }),
    productQuantity: faker.number.int({ min: 1, max: 500 }),
    averageValue: faker.number.float({ min: 100, max: 10000, fractionDigits: 2 }),
    mostPurchasedProduct: faker.commerce.productName(),
    customerRank: faker.helpers.arrayElement(['Gold', 'Silver', 'Bronze']),
  };
}

export const dataFakeCustomerCare = faker.helpers.multiple(createRandomCustomerCare, {
  count: 20,
});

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

export const dataFakeCustomerCareTicket = faker.helpers.multiple(createRandomCustomerCareTicket, {
  count: 20,
});

import { faker } from '@faker-js/faker';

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

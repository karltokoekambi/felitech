import { dataCatsApi } from './data-cats-api';

describe('dataCatsApi', () => {
  it('should work', () => {
    expect(dataCatsApi()).toEqual('data-cats-api');
  });
});

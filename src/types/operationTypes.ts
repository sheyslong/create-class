export enum OperationEnum {
  BUY = 'buy',
  SELL = 'sell',
}

type OperationType = 'buy' | 'sell';

export type Operation = {
  operation: OperationType,
  'unit-cost':  number,
  quantity: number
};

export type Operations = Operation[];

export type OperationTax = {
  tax: number
};
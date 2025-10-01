
import { OperationEnum, Operation } from "../../types/operationTypes";
import { FinancialOperation } from ".";

const buyOperation: Operation = {
  operation: OperationEnum.BUY,
  "unit-cost": 10,
  quantity: 5
};

const sellOperation: Operation = {
  operation: OperationEnum.SELL,
  "unit-cost": 15,
  quantity: 3
};

describe("FinancialOperation", () => {
  it("should correctly instantiate a buy operation", () => {
    const operation = new FinancialOperation(buyOperation);
    
    expect(operation.getUnitCost()).toBe(10);
    expect(operation.getQuantity()).toBe(5);
    expect(operation.isBuy()).toBeTruthy();

    expect(operation.getTax()).toBe(0);
  });

  it("should correctly instantiate a sell operation", () => {
    const operation = new FinancialOperation(sellOperation);

    expect(operation.getUnitCost()).toBe(15);
    expect(operation.getQuantity()).toBe(3);
    expect(operation.isBuy()).toBeFalsy();

    expect(operation.getTax()).toBe(0);
  });

  it("should calculate total operation value correctly", () => {
    const operation = new FinancialOperation(buyOperation);

    expect(operation.getTotalOperationValue()).toBe(50);
  });

  it("should set tax correctly and round to 2 decimals", () => {
    const operation = new FinancialOperation(buyOperation);

    operation.setTax(1);
    expect(operation.getTax()).toBe(1.00);

    operation.setTax(1.1);
    expect(operation.getTax()).toBe(1.10);


    operation.setTax(1.11);
    expect(operation.getTax()).toBe(1.11);

    operation.setTax(1.111);
    expect(operation.getTax()).toBe(1.11);
  });

  it("should return true only for BUY operations", () => {
    const buyOp = new FinancialOperation(buyOperation);
    const sellOp = new FinancialOperation(sellOperation);

    expect(buyOp.isBuy()).toBeTruthy();
    expect(sellOp.isBuy()).toBeFalsy();
  });
});

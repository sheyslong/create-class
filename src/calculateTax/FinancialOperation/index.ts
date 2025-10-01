import { OperationEnum, Operation } from "../../types/operationTypes";

export class FinancialOperation {
  private operation: Operation['operation'];
  private unitCost: Operation['unit-cost'];
  private quantity: Operation['quantity'];
  private tax: number = 0;

  constructor(operation: Operation) {
    this.operation = operation.operation;
    this.unitCost = operation['unit-cost'];
    this.quantity = operation.quantity;
  }

  getUnitCost(): Operation['unit-cost'] {
    return this.unitCost;
  }

  getQuantity(): Operation['quantity'] {
    return this.quantity;
  }

  getTax(): number {
    return this.tax;
  }

  setTax(tax: number) {
    this.tax = Number(tax.toFixed(2));
  }

  getTotalOperationValue(): number {
    return this.unitCost * this.quantity;
  }

  isBuy(): boolean {
    return this.operation === OperationEnum.BUY;
  }

}

import { FinancialOperation } from "../FinancialOperation";
import { OperationTax, Operations } from "../../types/operationTypes";
import { calculateProfitAndLoss } from "../../utils/calculateProfitAndLoss";

const CAPITAL_GAIN_TAX_RATE = 0.20;

export class FinancialOperationHistory {
  private operationsHistory: FinancialOperation[];
  private currentWeightedAveragePrice = 0;
  private accumulatedLossBalance = 0;
  private currentTotalQuantity = 0;

  constructor(operations: Operations = []) {
    this.operationsHistory = operations.map(op => new FinancialOperation(op));
    if (operations.length > 0) {
      this.processOperations();
    }
  }

  private setTotalQuantity(quantity: number) {
    this.currentTotalQuantity = quantity;
  }

  private setWeightedAveragePrice(price: number) {
    this.currentWeightedAveragePrice = Number(price.toFixed(2));
  }

  protected increaseTotalQuantity(quantity: number) {
    this.setTotalQuantity(this.currentTotalQuantity + quantity);
  }

  protected decreaseTotalQuantity(quantity: number) {
    this.setTotalQuantity(this.currentTotalQuantity - quantity);
  }

  protected increaseAccumulatedLoss(amount: number) {
    this.accumulatedLossBalance += amount;
  }

  protected decreaseAccumulatedLoss(amount: number) {
    this.accumulatedLossBalance -= amount;
  }

  protected processOperations() {
    for (const operation of this.operationsHistory) {
      if (operation.isBuy()) {
        this.handleBuyOperation(operation);
      } else {
        this.handleSellOperation(operation);
      }
    }
  }
  
  protected handleBuyOperation(operation: FinancialOperation) {
    this.updateWeightedAveragePrice(operation);
    this.increaseTotalQuantity(operation.getQuantity());
    operation.setTax(0);
  }
  
  protected handleSellOperation(operation: FinancialOperation) {
    const taxAmount = this.calculateTaxForSell(operation);
    this.decreaseTotalQuantity(operation.getQuantity());
    operation.setTax(taxAmount);
  }
  

  protected updateWeightedAveragePrice(operation: FinancialOperation) {
    const totalCost =
      this.currentWeightedAveragePrice * this.currentTotalQuantity +
      operation.getUnitCost() * operation.getQuantity();

    const updatedTotalQuantity =
      this.currentTotalQuantity + operation.getQuantity();

    this.setWeightedAveragePrice(totalCost / updatedTotalQuantity);
  }

  protected isSaleTaxExempt(operation: FinancialOperation, lossAmount: number): boolean {
    const totalSaleValue = operation.getTotalOperationValue();
    const isBelowExemptionThreshold = totalSaleValue <= 20000;
    const hasLoss = lossAmount > 0;

    return isBelowExemptionThreshold || hasLoss;
  }

  protected computeProfitTax(profitAmount: number): number {
    if(profitAmount > 0) return profitAmount * CAPITAL_GAIN_TAX_RATE
    return 0;
  }

  protected calculateTaxForSell(operation: FinancialOperation): number {
    const { profit, loss  } = calculateProfitAndLoss({
      weightedAveragePrice: this.currentWeightedAveragePrice,
      unitCost: operation.getUnitCost(),
      quantity: operation.getQuantity()
    });

    if (this.isSaleTaxExempt(operation, loss)) {
      this.increaseAccumulatedLoss(loss);
      return 0;
    }

    if (this.accumulatedLossBalance > 0) {
      const deductibleLoss = Math.min(profit, this.accumulatedLossBalance);
      this.decreaseAccumulatedLoss(deductibleLoss);
      return this.computeProfitTax(profit - deductibleLoss);
    }

    return this.computeProfitTax(profit);
  }

  getOperationsTax(): OperationTax[] {
    return this.operationsHistory.map(operation => ({
      tax: operation.getTax()
    }));
  }
}

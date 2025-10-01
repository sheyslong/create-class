import { FinancialOperation } from "../FinancialOperation";
import { OperationTax, Operations } from "../../types/operationTypes";
import { calculateLoss } from "../../utils/calculateLoss";
import { calculateProfit } from "../../utils/calculateProfit";

const CAPITAL_GAIN_TAX_RATE = 0.20;
const EXEMPTION_THRESHOLD = 20000;

export class FinancialOperationHistory {
  protected operationsHistory: FinancialOperation[] = [];
  protected currentWeightedAveragePrice = 0;
  protected accumulatedLossBalance = 0;
  protected currentTotalQuantity = 0;

  constructor(operations: Operations = []) {
    if (operations.length > 0) {
      this.operationsHistory = operations.map(op => new FinancialOperation(op));
      this.processOperations();
    }
  }

  private setTotalQuantity(quantity: number) {
    this.currentTotalQuantity = quantity;
  }

  private setWeightedAveragePrice(price: number) {
    this.currentWeightedAveragePrice = Number(price.toFixed(2));
  }

  private processOperations() {
    for (const operation of this.operationsHistory) {
      if (operation.isBuy()) {
        this.handleBuyOperation(operation);
      } else {
        this.handleSellOperation(operation);
      }
    }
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

    const newWeightedAveragePrice = totalCost / updatedTotalQuantity;

    if (!Number.isNaN(newWeightedAveragePrice)) 
      this.setWeightedAveragePrice(newWeightedAveragePrice);
  }

  protected isSaleTaxExempt(operation: FinancialOperation, lossAmount: number): boolean {
    const totalSaleValue = operation.getTotalOperationValue();
    const isBelowExemptionThreshold = totalSaleValue <= EXEMPTION_THRESHOLD;
    const hasLoss = lossAmount > 0;

    return isBelowExemptionThreshold || hasLoss;
  }

  protected computeProfitTax(profitAmount: number): number {
    if(profitAmount > 0) return profitAmount * CAPITAL_GAIN_TAX_RATE
    return 0;
  }

  protected calculateTaxForSell(operation: FinancialOperation): number {
    const lossAmount = calculateLoss({
      weightedAveragePrice: this.currentWeightedAveragePrice,
      unitCost: operation.getUnitCost(),
      quantity: operation.getQuantity()
    });

    if (this.isSaleTaxExempt(operation, lossAmount)) {
      this.increaseAccumulatedLoss(lossAmount);
      return 0;
    }

    const profitAmount = calculateProfit({
      weightedAveragePrice: this.currentWeightedAveragePrice,
      unitCost: operation.getUnitCost(),
      quantity: operation.getQuantity()
    });

    if (this.accumulatedLossBalance > 0) {
      const deductibleLoss = Math.min(profitAmount, this.accumulatedLossBalance);
      this.decreaseAccumulatedLoss(deductibleLoss);
      return this.computeProfitTax(profitAmount - deductibleLoss);
    }

    return this.computeProfitTax(profitAmount);
  }

  getOperationsTax(): OperationTax[] {
    return this.operationsHistory.map(operation => ({
      tax: operation.getTax()
    }));
  }
}

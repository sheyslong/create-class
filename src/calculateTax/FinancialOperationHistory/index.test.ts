import { FinancialOperationHistory } from ".";
import { FinancialOperation } from "../FinancialOperation";

class TestableFinancialHistory extends FinancialOperationHistory {

  getOperationsHistory(): FinancialOperation[] {
    return this.operationsHistory;
  }
  getCurrentWeightedAveragePrice(): number {
    return this.currentWeightedAveragePrice;
  };

  getAccumulatedLossBalance(): number {
    return this.accumulatedLossBalance;
  };

  getCurrentTotalQuantity(): number {
    return this.currentTotalQuantity;
  };

  exposeIncreaseTotalQuantity(q: number) {
    this.increaseTotalQuantity(q);
  }

  exposeDecreaseTotalQuantity(q: number) {
    this.decreaseTotalQuantity(q);
  }

  exposeIncreaseAccumulatedLoss(amount: number) {
    this.increaseAccumulatedLoss(amount);
  }

  exposeDecreaseAccumulatedLoss(amount: number) {
    this.decreaseAccumulatedLoss(amount);
  }

  exposeUpdateWeightedAveragePrice(op: FinancialOperation) {
    this.updateWeightedAveragePrice(op);
  }

  exposeIsSaleTaxExempt(op: FinancialOperation, loss: number) {
    return this.isSaleTaxExempt(op, loss);
  }

  public exposeComputeProfitTax(profit: number) {
    return this.computeProfitTax(profit);
  }

  public exposeCalculateTaxForSell(op: FinancialOperation) {
    return this.calculateTaxForSell(op);
  }
}
describe("FinancialOperationHistory protected functions", () => {
  it("should initialize default values", () => {
    const testableFinancialHistory = new TestableFinancialHistory();

    expect(testableFinancialHistory.getOperationsHistory()).toStrictEqual([])
    expect(testableFinancialHistory.getCurrentWeightedAveragePrice()).toBe(0)
    expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(0)
    expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
  })
  
  describe("increaseTotalQuantity / decreaseTotalQuantity", () => {

    it("should initialize total quantity with zero", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);

      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
    })

    it("should increase total quantity", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);

      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
      
      testableFinancialHistory.exposeIncreaseTotalQuantity(1);

      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(1)
    })

    it("should not change total quantity when increasing by zero", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);

      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
      
      testableFinancialHistory.exposeIncreaseTotalQuantity(0);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
    })

    it("should decrease total quantity when increasing by a negative number", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);

      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
      
      testableFinancialHistory.exposeIncreaseTotalQuantity(-1);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(-1)
    })

    it("should decrease total quantity", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
      
      testableFinancialHistory.exposeDecreaseTotalQuantity(1);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(-1)
    })

    it("should not change total quantity when decreasing by zero", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
      
      testableFinancialHistory.exposeDecreaseTotalQuantity(0);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
    })

    it("should increase total quantity when decreasing by a negative number", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(0)
      
      testableFinancialHistory.exposeDecreaseTotalQuantity(-1);
      
      expect(testableFinancialHistory.getCurrentTotalQuantity()).toBe(1)
    })
  })

  describe("increaseAccumulatedLoss / decreaseAccumulatedLoss", () => {
    it("should initialize accumulated loss with zero", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(0)
    })

    it("should increase accumulated loss", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      testableFinancialHistory.exposeIncreaseAccumulatedLoss(1);
      
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(1)
    })

    it("should not change accumulated loss when increasing by zero", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      testableFinancialHistory.exposeIncreaseAccumulatedLoss(0);
      
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(0)
    })

    it("should decrease accumulated loss when increasing by a negative number", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      testableFinancialHistory.exposeIncreaseAccumulatedLoss(-1);
      
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(-1)
    })

    it("should decrease accumulated loss", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      testableFinancialHistory.exposeDecreaseAccumulatedLoss(1);
      
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(-1)
    })

    it("should not change accumulated loss when decreasing by zero", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      testableFinancialHistory.exposeDecreaseAccumulatedLoss(0);
      
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(0)
    })

    it("should increase accumulated loss when decreasing by a negative number", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      testableFinancialHistory.exposeDecreaseAccumulatedLoss(-1);
      
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(1)
    })
  })

  describe("updateWeightedAveragePrice", () => {
    it("should initialize weighted average price with zero", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      expect(testableFinancialHistory.getCurrentWeightedAveragePrice()).toBe(0)
    })

    it("should update weighted average price after a buy operation", () =>{
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const buyOperation = new FinancialOperation({"operation":"buy", "unit-cost":10.00, "quantity": 100})
      
      testableFinancialHistory.exposeUpdateWeightedAveragePrice(buyOperation)
      
      expect(testableFinancialHistory.getCurrentWeightedAveragePrice()).toBe(10)
    })
  
    it("should not update weighted average price when all values are zero", () =>{
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const buyOperation = new FinancialOperation({"operation": "buy", "unit-cost": 0.00, "quantity": 0})
      
      testableFinancialHistory.exposeUpdateWeightedAveragePrice(buyOperation)
      
      expect(testableFinancialHistory.getCurrentWeightedAveragePrice()).toBe(0)
    })
  })

  describe("isSaleTaxExempt", () => {
    it("should return true when sale value is below exemption threshold", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 1.00, "quantity": 19_999})
      
      expect(testableFinancialHistory.exposeIsSaleTaxExempt(operation, 0)).toBeTruthy();
    })

    it("should return true when sale value equals exemption threshold", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 1.00, "quantity": 20_000})
      
      expect(testableFinancialHistory.exposeIsSaleTaxExempt(operation, 0)).toBeTruthy();
    })

    it("should return true when there is a loss", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 1.00, "quantity": 20_001})
      
      expect(testableFinancialHistory.exposeIsSaleTaxExempt(operation, 1)).toBeTruthy();
    })

    it("should return false when above threshold and no loss", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
     
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 1.00, "quantity": 20_001})
      
      expect(testableFinancialHistory.exposeIsSaleTaxExempt(operation, 0)).toBeFalsy();
    })
  })

  describe("computeProfitTax", () => {
    it("should return zero when profit is zero or negative", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      expect(testableFinancialHistory.exposeComputeProfitTax(0)).toBe(0);
    })

    it("should return 20% of profit when profit is positive", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      expect(testableFinancialHistory.exposeComputeProfitTax(1)).toBe(0.2);
    })
  })

  describe("calculateTaxForSell", () => {
    it("should return zero and keep accumulated loss unchanged when exempt due to low sale value", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const weightedAveragePriceIsThen = new FinancialOperation({"operation":"buy", "unit-cost": 10.00, "quantity": 100})
      testableFinancialHistory.exposeUpdateWeightedAveragePrice(weightedAveragePriceIsThen)
      
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 10.00, "quantity": 100})
      
      expect(testableFinancialHistory.exposeCalculateTaxForSell(operation)).toBe(0)
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(0)
    })

    it("should increase accumulated loss and return zero when there is a loss", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
     
      const weightedAveragePriceIsThen = new FinancialOperation({"operation":"buy", "unit-cost": 100.00, "quantity": 100})
      testableFinancialHistory.exposeUpdateWeightedAveragePrice(weightedAveragePriceIsThen)
     
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 10.00, "quantity": 100})
     
      expect(testableFinancialHistory.exposeCalculateTaxForSell(operation)).toBe(0)
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(9000)
    })

    it("should decrease accumulated loss and return tax when there is profit and loss balance available", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const weightedAveragePriceIsThen = new FinancialOperation({"operation":"buy", "unit-cost": 10.00, "quantity": 100})
      testableFinancialHistory.exposeUpdateWeightedAveragePrice(weightedAveragePriceIsThen)
      
      testableFinancialHistory.exposeIncreaseAccumulatedLoss(10)
      
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 100.00, "quantity": 20_001})
      
      expect(testableFinancialHistory.exposeCalculateTaxForSell(operation)).toBe(36_0016)
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(0)
    })

    it("should use all accumulated loss and return zero tax when loss balance is greater than profit", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const weightedAveragePriceIsThen = new FinancialOperation({"operation":"buy", "unit-cost": 10.00, "quantity": 100})
      testableFinancialHistory.exposeUpdateWeightedAveragePrice(weightedAveragePriceIsThen)
      
      testableFinancialHistory.exposeIncreaseAccumulatedLoss(1_800_090)
      
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 100.00, "quantity": 20_001})
      
      expect(testableFinancialHistory.exposeCalculateTaxForSell(operation)).toBe(0)
      expect(testableFinancialHistory.getAccumulatedLossBalance()).toBe(0)
    })

    it("should return profit tax when no accumulated loss is available", () => {
      const testableFinancialHistory = new TestableFinancialHistory([]);
      
      const weightedAveragePriceIsThen = new FinancialOperation({"operation":"buy", "unit-cost": 10.00, "quantity": 100})
      testableFinancialHistory.exposeUpdateWeightedAveragePrice(weightedAveragePriceIsThen)
      
      const operation = new FinancialOperation({"operation":"buy", "unit-cost": 100.00, "quantity": 20_001})
      
      expect(testableFinancialHistory.exposeCalculateTaxForSell(operation)).toBe(360_018)
    })
  })
})

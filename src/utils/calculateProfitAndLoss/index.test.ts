import { calculateProfitAndLoss } from ".";

describe("calculateProfitAndLoss", () => {
  it("should return zero for both profit and loss when unit cost equals weighted average price", () => {
    const { profit, loss } = calculateProfitAndLoss({
      weightedAveragePrice: 10,
      unitCost: 10,
      quantity: 10
    });

    expect(profit).toBe(0);
    expect(loss).toBe(0);
  });

  it("should return correct loss and zero profit when unit cost is below weighted average price", () => {
    const { profit, loss } = calculateProfitAndLoss({
      weightedAveragePrice: 10,
      unitCost: 9,
      quantity: 1
    });

    expect(profit).toBe(0);
    expect(loss).toBe(1);
  });

  it("should return correct profit and zero loss when unit cost is above weighted average price", () => {
    const { profit, loss } = calculateProfitAndLoss({
      weightedAveragePrice: 10,
      unitCost: 11,
      quantity: 1
    });

    expect(profit).toBe(1);
    expect(loss).toBe(0);
  });
});

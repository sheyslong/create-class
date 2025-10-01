import { calculateLoss } from ".";

describe("calculateLoss", () => {
  it("should return 0 when loss is 0", () => {
    const lossZero = calculateLoss({
      weightedAveragePrice: 10, 
      unitCost: 10, 
      quantity: 10
    });

    expect(lossZero).toBe(0);
  });

  it("should return 0 when loss is negative (-1)", () => {
    const lossNegative = calculateLoss({
      weightedAveragePrice: 10, 
      unitCost: 11, 
      quantity: 1
    });

    expect(lossNegative).toBe(0);
  });

  it("should return 1 when loss is positive (1)", () => {
    const lossPositive = calculateLoss({
      weightedAveragePrice: 10, 
      unitCost: 9, 
      quantity: 1
    });

    expect(lossPositive).toBe(1);
  });
});

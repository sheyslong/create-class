import { calculateProfit } from ".";

describe("calculateProfit", () => {
  it("should return 0 when profit is 0", () => {
    const profitZero = calculateProfit({
      weightedAveragePrice: 10, 
      unitCost: 10, 
      quantity: 10
    });

    expect(profitZero).toBe(0);
  });

  it("should return 0 when profit is negative (-1)", () => {
    const profitNegative = calculateProfit({
      weightedAveragePrice: 10, 
      unitCost: 9, 
      quantity: 1
    });

    expect(profitNegative).toBe(0);
  });

  it("should return 1 when profit is positive (1)", () => {
    const profitPositive = calculateProfit({
      weightedAveragePrice: 10, 
      unitCost: 11, 
      quantity: 1
    });

    expect(profitPositive).toBe(1);
  });
});

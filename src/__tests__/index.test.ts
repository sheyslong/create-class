import { Operations } from "../types/operationTypes";
import { FinancialOperationHistory } from "../calculateTax/FinancialOperationHistory";

describe("calculateTax", () => {
  it("should return empty taxes list when nos has operations", () => {
    const history = new FinancialOperationHistory();

    const taxes = history.getOperationsTax();

    expect(taxes).toStrictEqual([]);
  });

  it("should return empty array when no receive list", () => {
    const operations: Operations = [];
    const history = new FinancialOperationHistory(operations);

    const taxes = history.getOperationsTax();

    expect(taxes).toStrictEqual([]);
  })

  it("should return taxes zero because all operation sell are below the exemption threshold ", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost": 1.00, "quantity": 20_000},
      {"operation":"sell", "unit-cost": 1.00, "quantity": 20_000},

    ];
    const history = new FinancialOperationHistory(operations);

    const taxes = history.getOperationsTax();

    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0}]

    expect(taxes).toStrictEqual(expectedTaxes);
  })

  it("should return taxes zero because no has profit", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost": 1.00, "quantity": 20_001},
      {"operation":"sell", "unit-cost": 1.00, "quantity": 20_001},

    ];
    const history = new FinancialOperationHistory(operations);

    const taxes = history.getOperationsTax();

    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0}]

    expect(taxes).toStrictEqual(expectedTaxes);
  })

  it("should return taxes zero because has loss", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost": 5.00, "quantity": 20_001},
      {"operation":"sell", "unit-cost": 1.00, "quantity": 20_001},

    ];
    const history = new FinancialOperationHistory(operations);

    const taxes = history.getOperationsTax();

    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0}]

    expect(taxes).toStrictEqual(expectedTaxes);
  })

  it("should return taxes because has profit", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost": 1.00, "quantity": 20_001},
      {"operation":"sell", "unit-cost": 5.00, "quantity": 20_001},

    ];
    const history = new FinancialOperationHistory(operations);

    const taxes = history.getOperationsTax();

    const expectedTaxes = [{"tax": 0.0},{"tax": 16_000.8}]

    expect(taxes).toStrictEqual(expectedTaxes);
  })

  it("should calculate taxes correctly for case one", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 100},
      {"operation":"sell", "unit-cost":15.00, "quantity": 50},
      {"operation":"sell", "unit-cost":15.00, "quantity": 50}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0},{"tax": 0.0}]

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case two", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":20.00, "quantity": 5000},
      {"operation":"sell", "unit-cost":5.00, "quantity": 5000}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 10000.0},{"tax": 0.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case three", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":5.00, "quantity": 5000},
      {"operation":"sell", "unit-cost":20.00, "quantity": 3000}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0},{"tax": 1000.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case four", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 10000},
      {"operation":"buy", "unit-cost":25.00, "quantity": 5000},
      {"operation":"sell", "unit-cost":15.00, "quantity": 10000}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0},{"tax": 0.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case five", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 10000},
      {"operation":"buy", "unit-cost":25.00, "quantity": 5000},
      {"operation":"sell", "unit-cost":15.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":25.00, "quantity": 5000}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},{"tax": 10000.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case six", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":2.00, "quantity": 5000},
      {"operation":"sell", "unit-cost":20.00, "quantity": 2000},
      {"operation":"sell", "unit-cost":20.00, "quantity": 2000},
      {"operation":"sell", "unit-cost":25.00, "quantity": 1000}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},{"tax": 3000.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case seven", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":2.00, "quantity": 5000},
      {"operation":"sell", "unit-cost":20.00, "quantity": 2000},
      {"operation":"sell", "unit-cost":20.00, "quantity": 2000},
      {"operation":"sell", "unit-cost":25.00, "quantity": 1000},
      {"operation":"buy", "unit-cost":20.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":15.00, "quantity": 5000},
      {"operation":"sell", "unit-cost":30.00, "quantity": 4350},
      {"operation":"sell", "unit-cost":30.00, "quantity": 650}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},{"tax": 3000.0},
      {"tax": 0.0},{"tax": 0.0},{"tax": 3700.0},{"tax": 0.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case eigth", () => {
    const operations: Operations = [
      {"operation":"buy", "unit-cost":10.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":50.00, "quantity": 10000},
      {"operation":"buy", "unit-cost":20.00, "quantity": 10000},
      {"operation":"sell", "unit-cost":50.00, "quantity": 10000}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 80000.0},{"tax": 0.0},{"tax": 60000.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });

  it("should calculate taxes correctly for case nine", () => {
    const operations: Operations = [
      {"operation": "buy", "unit-cost": 5000.00, "quantity": 10},
      {"operation": "sell", "unit-cost": 4000.00, "quantity": 5},
      {"operation": "buy", "unit-cost": 15000.00, "quantity": 5},
      {"operation": "buy", "unit-cost": 4000.00, "quantity": 2},
      {"operation": "buy", "unit-cost": 23000.00, "quantity": 2},
      {"operation": "sell", "unit-cost": 20000.00, "quantity": 1},
      {"operation": "sell", "unit-cost": 12000.00, "quantity": 10},
      {"operation": "sell", "unit-cost": 15000.00, "quantity": 3}
    ];

    const history = new FinancialOperationHistory(operations);
    
    const expectedTaxes = [{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},{"tax": 0.0},
      {"tax": 0.0},{"tax": 1000.0},{"tax": 2400.0}];

    expect(history.getOperationsTax()).toStrictEqual(expectedTaxes);
  });


});


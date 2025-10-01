#!/usr/bin/env ts-node
import readline from "readline";
import { FinancialOperationHistory } from "../src/calculateTax/FinancialOperationHistory";
import { Operations } from "../src/types/operationTypes";

console.log("Digite/cole operações linha a linha (cada linha = um objeto JSON):");
console.log(`Exemplo de linha:
{"operation":"buy", "unit-cost":10.00, "quantity":10000}`);
console.log("Quando terminar, pressione Enter em uma linha vazia para calcular.\n");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: true
});

const operations: Operations[] = [];

rl.on("line", (line) => {
  const trimmed = line.trim();

  if (trimmed === "") {
    rl.close();
    return;
  }

  if (trimmed === "[" || trimmed === "]" || trimmed === ",") {
    return;
  }

  let parsed: any = null;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    const cleaned = trimmed.replace(/,\s*$/, "");
    try {
      parsed = JSON.parse(cleaned);
    } catch (err2) {
      return;
    }
  }

  operations.push(parsed);
});

rl.on("close", () => {

  if (operations.length === 0) {
    process.exit(0);
  }

  try {
    for (const financialOperationHistory of operations) {
      const history = new FinancialOperationHistory(financialOperationHistory);
      const taxes = history.getOperationsTax();
      console.log(JSON.stringify(taxes));
    }

  } catch (err: any) {
    console.error("Erro ao calcular impostos:", err?.message ?? err);
  }

  process.exit(0);
});

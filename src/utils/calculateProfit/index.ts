type CalculateProfitParams = {
  unitCost: number,            
  weightedAveragePrice: number, 
  quantity: number              
}

export function calculateProfit({ weightedAveragePrice, unitCost, quantity }: CalculateProfitParams): number {
  const profit = (unitCost - weightedAveragePrice) * quantity;
  
  if(profit > 0) return profit
  return 0;
}

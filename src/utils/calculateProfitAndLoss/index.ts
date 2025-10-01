type CalculateProfitAndLossParams = {
  unitCost: number,            
  weightedAveragePrice: number, 
  quantity: number              
}

export function calculateProfitAndLoss({ weightedAveragePrice, unitCost, quantity }: CalculateProfitAndLossParams) {
  const trade = (unitCost - weightedAveragePrice) * quantity;
  
  return {
    profit: trade > 0 ? trade : 0,
    loss: trade < 0 ? -1*trade : 0
  }
}

type CalculateLossParams = {
  unitCost: number,            
  weightedAveragePrice: number, 
  quantity: number              
}

export function calculateLoss({ weightedAveragePrice, unitCost, quantity }: CalculateLossParams): number {
  const loss = (weightedAveragePrice - unitCost) * quantity;
  
  if(loss > 0) return loss;
  return 0;
}

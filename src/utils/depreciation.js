// utils/depreciation.js

/**
 * Computes the dynamic depreciated value of an asset.
 * @param {Number} cost - Original acquisition value of the asset.
 * @param {Date} purchaseDate - The date the asset was acquired.
 * @param {Object} category - The category object populated with config parameters.
 * @returns {Number} Calculated book value.
 */
function calculateCurrentBookValue(cost, purchaseDate, category) {
  if (!category || category.depreciationMethod === 'None') {
    return cost;
  }

  const startDate = new Date(purchaseDate);
  const currentDate = new Date();
  
  // Calculate elapsed months
  const monthsDiff = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + 
                     (currentDate.getMonth() - startDate.getMonth());
  
  if (monthsDiff <= 0) return cost;

  const { depreciationMethod, usefulLifeMonths, residualValuePercentage, annualDepreciationRate } = category;

  if (depreciationMethod === 'SLM') {
    const usefulLife = usefulLifeMonths || 12; // Avoid divide by zero
    const residualFactor = (residualValuePercentage || 0) / 100;
    const salvageValue = cost * residualFactor;
    
    const totalDepreciableAmt = cost - salvageValue;
    const monthlyDepreciation = totalDepreciableAmt / usefulLife;
    const accumulatedDepreciation = monthlyDepreciation * Math.min(monthsDiff, usefulLife);
    
    return Math.max(cost - accumulatedDepreciation, salvageValue);
  }

  if (depreciationMethod === 'WDV') {
    const yearlyRate = (annualDepreciationRate || 0) / 100;
    const yearsElapsed = monthsDiff / 12;
    
    // WDV Formula: Book Value = Cost * (1 - Rate)^Years
    const currentVal = cost * Math.pow((1 - yearlyRate), yearsElapsed);
    const minResidual = cost * ((residualValuePercentage || 0) / 100);
    
    return Math.max(currentVal, minResidual);
  }

  return cost;
}

module.exports = { calculateCurrentBookValue };
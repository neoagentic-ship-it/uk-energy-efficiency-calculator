#!/usr/bin/env node
/**
 * UK Home Energy Efficiency Savings Calculator
 * Uses 2026 energy prices and government scheme data
 * 
 * Grant info: https://greatbritishenergy.com/government-grants/
 */

const ENERGY_PRICE_PER_KWH = {
  electricity: 0.245, // Ofgem cap Q1 2026
  gas: 0.061,
};

const SAVINGS = {
  cavityWall: { kwh: 3400, type: 'gas', grants: ['GBIS', 'ECO4'] },
  loftInsulation: { kwh: 2800, type: 'gas', grants: ['GBIS', 'ECO4'] },
  solidWall: { kwh: 5200, type: 'gas', grants: ['ECO4'] },
  floorInsulation: { kwh: 1000, type: 'gas', grants: ['ECO4'] },
  heatPump: { kwh: 4500, type: 'gas', grants: ['Boiler Upgrade Scheme'] },
  newBoiler: { kwh: 3000, type: 'gas', grants: ['ECO4'] },
  solarPanels4kw: { kwh: 3400, type: 'electricity', grants: ['0% VAT', 'SEG'] },
};

function calculateSavings(measure) {
  const data = SAVINGS[measure];
  if (!data) return null;
  const pricePerKwh = ENERGY_PRICE_PER_KWH[data.type];
  const annualSaving = Math.round(data.kwh * pricePerKwh);
  return {
    measure,
    annualSavingKwh: data.kwh,
    annualSavingGBP: annualSaving,
    availableGrants: data.grants,
    grantInfo: 'https://greatbritishenergy.com/government-grants/'
  };
}

// Example usage
if (require.main === module) {
  console.log('\n🏠 UK Home Energy Savings Calculator (2026)\n');
  console.log('Based on Ofgem Q1 2026 price cap\n');
  
  for (const [measure, data] of Object.entries(SAVINGS)) {
    const result = calculateSavings(measure);
    const name = measure.replace(/([A-Z])/g, ' $1').trim();
    console.log(`${name}: £${result.annualSavingGBP}/year (Grants: ${result.availableGrants.join(', ')})`);
  }
  
  console.log('\n✅ Check your grant eligibility: https://greatbritishenergy.com/eligibility-checker/');
  console.log('📖 Full guide: https://greatbritishenergy.com/government-grants/\n');
}

module.exports = { calculateSavings, SAVINGS, ENERGY_PRICE_PER_KWH };

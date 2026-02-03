import type { ItemCategory } from './types';

export const CARBON_FACTORS: Record<ItemCategory | 'General', number> = {
    Laptops: 20,
    Phones: 50,
    Parts: 2.5,
    Other: 2.5,
    General: 2.5,
};

/**
 * Calculates carbon savings for a given item.
 * @param weightKg - The weight of the item in kilograms.
 * @param category - The category of the item.
 * @returns The calculated carbon savings in kg of CO2.
 */
export function calculateCarbonSavings(
  weightKg: number,
  category: ItemCategory
): number {
  const factor = CARBON_FACTORS[category] || CARBON_FACTORS.General;
  const savings = weightKg * factor;
  // Return savings rounded to 2 decimal places
  return Math.round((savings + Number.EPSILON) * 100) / 100;
}

export function getCarbonBreakdown(weightKg: number, category: ItemCategory) {
    const factor = CARBON_FACTORS[category] || CARBON_FACTORS.General;
    const result = calculateCarbonSavings(weightKg, category);
    return {
        weight: weightKg,
        factor: factor,
        total: result,
        explanation: `${weightKg}kg × ${factor}kg CO₂/kg`
    };
}

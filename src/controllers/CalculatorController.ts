// CONTROLLER: Gold calculator logic
import { GoldCalculatorModel, type CalculationResult } from '../models/GoldCalculator';

export class CalculatorController {
  private calculatorModel: GoldCalculatorModel;

  constructor(calculatorModel: GoldCalculatorModel) {
    this.calculatorModel = calculatorModel;
  }

  calculatePrice(
    goldRate: number,
    grams: number,
    makingCharge: number
  ): CalculationResult | null {
    // Validation
    if (goldRate <= 0 || grams <= 0) {
      return null;
    }

    if (makingCharge < 0) {
      return null;
    }

    return this.calculatorModel.calculateGoldPrice(goldRate, grams, makingCharge);
  }

  getAvailableKarats() {
    return this.calculatorModel.availableKarats;
  }

  getKaratPurity(karat: number): number {
    return this.calculatorModel.getKaratPurity(karat);
  }
}
// MODEL: Gold price calculation logic
export interface CalculationResult {
    basePrice: number;
    subtotal: number;
    tax: number;
    finalPrice: number;
  }
  
  export interface GoldKarat {
    karat: number;
    purity: number;
  }
  
  export class GoldCalculatorModel {
    private readonly TAX_RATE = 0.12; // 12% tax
  
    readonly availableKarats: GoldKarat[] = [
      { karat: 24, purity: 100 },
      { karat: 23, purity: 95.83 },
      { karat: 22, purity: 91.67 },
      { karat: 18, purity: 75 },
      { karat: 14, purity: 58.33 },
      { karat: 10, purity: 41.67 }
    ];
  
    calculateGoldPrice(
      goldRate: number,
      grams: number,
      makingCharge: number
    ): CalculationResult {
      // Formula: (gold rate * grams + making charge) + 12% = final gold price
      const basePrice = goldRate * grams;
      const subtotal = basePrice + makingCharge;
      const tax = subtotal * this.TAX_RATE;
      const finalPrice = subtotal + tax;
  
      return {
        basePrice,
        subtotal,
        tax,
        finalPrice
      };
    }
  
    getKaratPurity(karat: number): number {
      const karatInfo = this.availableKarats.find(k => k.karat === karat);
      return karatInfo ? karatInfo.purity : 0;
    }
  }
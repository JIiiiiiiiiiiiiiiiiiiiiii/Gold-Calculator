<template>
  <div class="calculator-container">
    <div class="header-bar">
      <div class="header-content">
        <div class="logo-section">
          <div class="gold-icon">
            <TrendingUp :size="28" :stroke-width="2.5" class="icon" />
          </div>
          <h1>Gold Price Calculator</h1>
        </div>
        <button @click="handleLogout" class="logout-btn">
          <LogOut :size="18" :stroke-width="2" />
          <span>Logout</span>
        </button>
      </div>
    </div>

    <div class="calculator-content">
      <!-- Karat Selection -->
      <div class="karat-selection">
        <div class="section-header">
          <h2>Select Gold Karat</h2>
          <p>Choose from premium gold purity levels</p>
        </div>
        <div class="karat-grid">
          <button
            v-for="karat in karats"
            :key="karat.karat"
            @click="selectKarat(karat.karat)"
            :class="['karat-btn', { active: selectedKarat === karat.karat }]"
          >
            <Sparkles :size="20" :stroke-width="2" class="karat-icon" />
            <span class="karat-value">{{ karat.karat }}K</span>
            <span class="karat-purity">{{ karat.purity.toFixed(1) }}% Pure</span>
          </button>
        </div>
      </div>

      <!-- Calculator Form -->
      <transition name="slide-fade">
        <div v-if="selectedKarat" class="calculator-form">
          <div class="gold-card">
            <div class="card-header">
              <h3>{{ selectedKarat }}K Gold Calculator</h3>
              <div class="purity-badge">
                <Award :size="16" :stroke-width="2" />
                <span class="badge-label">Purity</span>
                <span class="badge-value">{{ currentPurity }}%</span>
              </div>
            </div>

            <div class="form-grid">
              <div class="input-group">
                <label for="gold-rate">
                  <DollarSign :size="16" :stroke-width="2" />
                  <span class="label-text">Gold Rate</span>
                  <span class="label-unit">per gram</span>
                </label>
                <div class="input-with-icon">
                  <DollarSign :size="18" :stroke-width="2.5" class="input-icon" />
                  <input
                    id="gold-rate"
                    v-model.number="goldRate"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    class="gold-input"
                  />
                </div>
              </div>

              <div class="input-group">
                <label for="weight">
                  <Scale :size="16" :stroke-width="2" />
                  <span class="label-text">Weight</span>
                  <span class="label-unit">grams</span>
                </label>
                <div class="input-with-icon">
                  <Scale :size="18" :stroke-width="2.5" class="input-icon" />
                  <input
                    id="weight"
                    v-model.number="grams"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    class="gold-input"
                  />
                </div>
              </div>

              <div class="input-group full-width">
                <label for="making-charge">
                  <Wrench :size="16" :stroke-width="2" />
                  <span class="label-text">Making Charge</span>
                  <span class="label-unit">optional</span>
                </label>
                <div class="input-with-icon">
                  <DollarSign :size="18" :stroke-width="2.5" class="input-icon" />
                  <input
                    id="making-charge"
                    v-model.number="makingCharge"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    class="gold-input"
                  />
                </div>
              </div>
            </div>

            <button @click="handleCalculate" class="calculate-button">
              <Calculator :size="20" :stroke-width="2" />
              <span class="button-text">Calculate Price</span>
              <ArrowRight :size="20" :stroke-width="2.5" class="button-arrow" />
            </button>

            <!-- Result Display -->
            <transition name="fade-scale">
              <div v-if="result" class="result-display">
                <div class="result-header">
                  <Receipt :size="20" :stroke-width="2" />
                  <h4>Price Breakdown</h4>
                </div>
                
                <div class="result-items">
                  <div class="result-row">
                    <span class="result-label">
                      <CircleDot :size="14" :stroke-width="2" />
                      Base Price
                    </span>
                    <span class="result-value">${{ result.basePrice.toFixed(2) }}</span>
                  </div>
                  <div class="result-row">
                    <span class="result-label">
                      <CircleDot :size="14" :stroke-width="2" />
                      Making Charge
                    </span>
                    <span class="result-value">${{ makingCharge.toFixed(2) }}</span>
                  </div>
                  <div class="result-row subtotal">
                    <span class="result-label">
                      <Minus :size="14" :stroke-width="2" />
                      Subtotal
                    </span>
                    <span class="result-value">${{ result.subtotal.toFixed(2) }}</span>
                  </div>
                  <div class="result-row">
                    <span class="result-label">
                      <Percent :size="14" :stroke-width="2" />
                      Tax (12%)
                    </span>
                    <span class="result-value">${{ result.tax.toFixed(2) }}</span>
                  </div>
                  <div class="result-row final">
                    <span class="result-label">
                      <BadgeCheck :size="18" :stroke-width="2.5" />
                      Final Price
                    </span>
                    <span class="result-value-large">${{ result.finalPrice.toFixed(2) }}</span>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  TrendingUp, 
  LogOut, 
  Sparkles, 
  Award, 
  DollarSign, 
  Scale, 
  Wrench,
  Calculator,
  ArrowRight,
  Receipt,
  CircleDot,
  Minus,
  Percent,
  BadgeCheck
} from 'lucide-vue-next';
import type { GoldKarat, CalculationResult } from '../models/GoldCalculator';

const props = defineProps<{
  karats: GoldKarat[]
}>();

const emit = defineEmits<{
  logout: []
  calculate: [goldRate: number, grams: number, makingCharge: number]
}>();

const selectedKarat = ref<number | null>(null);
const goldRate = ref(0);
const grams = ref(0);
const makingCharge = ref(0);
const result = ref<CalculationResult | null>(null);

const currentPurity = computed(() => {
  if (!selectedKarat.value) return '0.00';
  const karat = props.karats.find(k => k.karat === selectedKarat.value);
  return karat ? karat.purity.toFixed(2) : '0.00';
});

const selectKarat = (karat: number) => {
  selectedKarat.value = karat;
  result.value = null;
};

const handleCalculate = () => {
  if (goldRate.value <= 0 || grams.value <= 0) {
    alert('Please enter valid values!');
    return;
  }
  
  emit('calculate', goldRate.value, grams.value, makingCharge.value);
};

const handleLogout = () => {
  emit('logout');
};

// Expose method to set result from parent
const setResult = (calculationResult: CalculationResult) => {
  result.value = calculationResult;
};

defineExpose({
  setResult
});
</script>

<style scoped>
.calculator-container {
  min-height: 100vh;
  padding-bottom: 40px;
  animation: fade-in 0.5s ease-out;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.header-bar {
  background: linear-gradient(135deg, rgba(42, 36, 25, 0.85) 0%, rgba(31, 26, 19, 0.95) 100%);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(212, 175, 55, 0.25);
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
  animation: slide-down 0.5s ease-out;
}

@keyframes slide-down {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 22px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 18px;
}

.gold-icon {
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, #ffd700, #f4c430, #d4af37);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(255, 215, 0, 0.4);
  animation: icon-pulse 2s ease-in-out infinite;
}

@keyframes icon-pulse {
  0%, 100% { 
    transform: scale(1);
    box-shadow: 0 6px 16px rgba(255, 215, 0, 0.4);
  }
  50% { 
    transform: scale(1.05);
    box-shadow: 0 8px 20px rgba(255, 215, 0, 0.6);
  }
}

.gold-icon .icon {
  color: #1a1a1a;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.header-bar h1 {
  color: #ffe6a8;
  font-size: 1.7em;
  font-weight: 800;
  margin: 0;
  text-shadow: 0 2px 8px rgba(255, 215, 0, 0.4);
  letter-spacing: -0.6px;
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 215, 0, 0.12);
  border: 2px solid rgba(212, 175, 55, 0.5);
  border-radius: 12px;
  padding: 12px 30px;
  color: #ffe6a8;
  font-weight: 700;
  font-size: 0.96em;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.logout-btn:hover {
  background: rgba(255, 215, 0, 0.22);
  border-color: #ffd700;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(255, 215, 0, 0.35);
}

.calculator-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 48px 20px;
}

.karat-selection {
  margin-bottom: 56px;
  animation: slide-up 0.6s ease-out 0.2s backwards;
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.section-header {
  text-align: center;
  margin-bottom: 36px;
}

.section-header h2 {
  color: #ffe6a8;
  font-size: 2.2em;
  font-weight: 800;
  margin-bottom: 10px;
  letter-spacing: -0.6px;
  text-shadow: 0 2px 12px rgba(255, 215, 0, 0.4);
}

.section-header p {
  color: #e5c88d;
  font-size: 1.08em;
  opacity: 0.95;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.karat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
  gap: 22px;
  max-width: 950px;
  margin: 0 auto;
}

.karat-btn {
  background: linear-gradient(145deg, rgba(42, 36, 25, 0.75), rgba(31, 26, 19, 0.9));
  backdrop-filter: blur(10px);
  border: 2px solid rgba(139, 115, 85, 0.5);
  border-radius: 18px;
  padding: 28px 22px;
  cursor: pointer;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  position: relative;
  overflow: hidden;
}

.karat-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, transparent, rgba(255, 215, 0, 0.08));
  opacity: 0;
  transition: opacity 0.35s;
}

.karat-btn:hover::before {
  opacity: 1;
}

.karat-icon {
  color: #d4af37;
  transition: all 0.35s;
}

.karat-value {
  color: #e5c88d;
  font-size: 1.95em;
  font-weight: 800;
  transition: all 0.35s;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.karat-purity {
  color: #b8956e;
  font-size: 0.92em;
  font-weight: 600;
  transition: all 0.35s;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.karat-btn:hover {
  border-color: rgba(212, 175, 55, 0.7);
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 10px 28px rgba(255, 215, 0, 0.25);
}

.karat-btn:hover .karat-value {
  color: #ffd700;
  transform: scale(1.08);
}

.karat-btn:hover .karat-purity {
  color: #d4af37;
}

.karat-btn:hover .karat-icon {
  color: #ffd700;
  transform: rotate(15deg) scale(1.15);
}

.karat-btn.active {
  background: linear-gradient(135deg, #ffd700, #f4c430, #d4af37);
  border-color: #ffd700;
  box-shadow: 0 10px 36px rgba(255, 215, 0, 0.5);
  transform: translateY(-6px) scale(1.03);
}

.karat-btn.active .karat-value,
.karat-btn.active .karat-purity,
.karat-btn.active .karat-icon {
  color: #1a1a1a;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.3);
}

.calculator-form {
  max-width: 750px;
  margin: 0 auto;
}

.gold-card {
  background: linear-gradient(145deg, rgba(42, 36, 25, 0.98), rgba(31, 26, 19, 0.98));
  backdrop-filter: blur(15px);
  border-radius: 28px;
  padding: 44px;
  box-shadow: 
    0 25px 70px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(212, 175, 55, 0.35);
  border: 2px solid transparent;
  background-clip: padding-box;
  position: relative;
}

.gold-card::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(135deg, #ffd700, #d4af37, #8b7355, #d4af37, #ffd700);
  border-radius: 28px;
  z-index: -1;
  opacity: 0.45;
  animation: border-flow 6s linear infinite;
}

@keyframes border-flow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 36px;
  flex-wrap: wrap;
  gap: 18px;
}

.card-header h3 {
  color: #ffe6a8;
  font-size: 1.95em;
  font-weight: 800;
  margin: 0;
  letter-spacing: -0.6px;
  text-shadow: 0 2px 8px rgba(255, 215, 0, 0.35);
}

.purity-badge {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 215, 0, 0.12);
  padding: 10px 20px;
  border-radius: 24px;
  border: 1px solid rgba(212, 175, 55, 0.4);
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.15);
}

.badge-label {
  color: #e5c88d;
  font-size: 0.88em;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.badge-value {
  color: #ffe6a8;
  font-weight: 800;
  font-size: 1.15em;
  text-shadow: 0 1px 3px rgba(255, 215, 0, 0.3);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
  margin-bottom: 36px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.input-group.full-width {
  grid-column: 1 / -1;
}

.input-group label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.label-text {
  color: #e5c88d;
  font-size: 0.92em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  flex: 1;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.label-unit {
  color: #b8956e;
  font-size: 0.88em;
  font-style: italic;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 20px;
  color: #d4af37;
  pointer-events: none;
  z-index: 1;
}

.gold-input {
  width: 100%;
  background: rgba(255, 215, 0, 0.05);
  border: 2px solid rgba(139, 115, 85, 0.5);
  border-radius: 14px;
  padding: 17px 20px 17px 50px;
  color: #ffe6a8;
  font-size: 1.08em;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.gold-input:hover {
  border-color: rgba(212, 175, 55, 0.7);
  background: rgba(255, 215, 0, 0.08);
}

.gold-input:focus {
  outline: none;
  border-color: #ffd700;
  background: rgba(255, 215, 0, 0.12);
  box-shadow: 
    0 0 0 4px rgba(255, 215, 0, 0.15),
    0 4px 16px rgba(255, 215, 0, 0.28);
  transform: translateY(-1px);
}

.gold-input::placeholder {
  color: rgba(139, 115, 85, 0.6);
}

.calculate-button {
  width: 100%;
  background: linear-gradient(135deg, #ffd700 0%, #f4c430 50%, #d4af37 100%);
  border: none;
  border-radius: 14px;
  padding: 20px 28px;
  color: #1a1a1a;
  font-size: 1.18em;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 
    0 6px 20px rgba(255, 215, 0, 0.38),
    inset 0 2px 0 rgba(255, 255, 255, 0.35);
  text-transform: uppercase;
  letter-spacing: 1.2px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 12px;
}

.calculate-button:hover {
  transform: translateY(-3px);
  box-shadow: 
    0 8px 28px rgba(255, 215, 0, 0.5),
    inset 0 2px 0 rgba(255, 255, 255, 0.45);
}

.calculate-button:hover .button-arrow {
  transform: translateX(6px);
}

.calculate-button:active {
  transform: translateY(-1px);
}

.button-arrow {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.result-display {
  margin-top: 36px;
  padding-top: 36px;
  border-top: 1px solid rgba(139, 115, 85, 0.35);
}

.result-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.result-header h4 {
  color: #e5c88d;
  font-size: 1.15em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.result-items {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.result-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
}

.result-row.subtotal {
  padding-top: 18px;
  border-top: 1px solid rgba(139, 115, 85, 0.25);
}

.result-row.final {
  margin-top: 12px;
  padding: 24px;
  background: rgba(255, 215, 0, 0.08);
  border-radius: 14px;
  border: 1px solid rgba(212, 175, 55, 0.35);
  box-shadow: 0 4px 16px rgba(255, 215, 0, 0.15);
  animation: final-result 0.5s ease-out;
}

@keyframes final-result {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.result-label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #e5c88d;
  font-size: 1.02em;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.result-value {
  color: #ffe6a8;
  font-weight: 800;
  font-size: 1.15em;
  text-shadow: 0 1px 3px rgba(255, 215, 0, 0.3);
}

.result-value-large {
  color: #ffd700;
  font-size: 2em;
  font-weight: 800;
  text-shadow: 0 2px 10px rgba(255, 215, 0, 0.5);
}

/* Animations */
.slide-fade-enter-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-fade-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 1, 1);
}

.slide-fade-enter-from {
  transform: translateY(30px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(15px);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .calculator-content {
    padding: 40px 20px;
  }
}

@media (max-width: 768px) {
  .header-content {
    padding: 18px 20px;
  }
  
  .header-bar h1 {
    font-size: 1.4em;
  }
  
  .gold-icon {
    width: 46px;
    height: 46px;
  }
  
  .gold-icon .icon {
    width: 24px;
    height: 24px;
  }
  
  .logout-btn {
    padding: 11px 24px;
    font-size: 0.92em;
  }
  
  .section-header h2 {
    font-size: 1.8em;
  }
  
  .karat-grid {
    grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
    gap: 18px;
  }
  
  .karat-btn {
    padding: 24px 18px;
  }
  
  .karat-value {
    font-size: 1.7em;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .gold-card {
    padding: 36px 28px;
  }
  
  .card-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .card-header h3 {
    font-size: 1.65em;
  }
}

@media (max-width: 480px) {
  .header-content {
    flex-direction: column;
    gap: 14px;
    align-items: flex-start;
  }
  
  .logo-section {
    gap: 14px;
  }
  
  .header-bar h1 {
    font-size: 1.25em;
  }
  
  .logout-btn {
    width: 100%;
    justify-content: center;
  }
  
  .calculator-content {
    padding: 28px 16px;
  }
  
  .section-header h2 {
    font-size: 1.55em;
  }
  
  .section-header p {
    font-size: 0.98em;
  }
  
  .karat-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }
  
  .gold-card {
    padding: 28px 22px;
  }
  
  .card-header h3 {
    font-size: 1.45em;
  }
  
  .gold-input {
    padding: 15px 18px 15px 46px;
    font-size: 1.02em;
  }
  
  .calculate-button {
    padding: 18px 24px;
    font-size: 1.05em;
  }
  
  .result-value-large {
    font-size: 1.7em;
  }
}
</style>
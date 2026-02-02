<template>
  <div class="app">
    <!-- Auth View -->
    <AuthView
      v-if="!isLoggedIn"
      @login="onLogin"
      @register="onRegister"
    />

    <!-- Calculator View -->
    <CalculatorView
      v-else
      ref="calculatorViewRef"
      :karats="availableKarats"
      @logout="onLogout"
      @calculate="onCalculate"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AuthView from './views/AuthView.vue';
import CalculatorView from './views/CalculatorView.vue';
import { UserModel } from './models/User';
import { GoldCalculatorModel } from './models/GoldCalculator';
import { AuthController } from './controllers/AuthController';
import { CalculatorController } from './controllers/CalculatorController';

// Initialize Models
const userModel = new UserModel();
const goldCalculatorModel = new GoldCalculatorModel();

// Initialize Controllers
const authController = new AuthController(userModel);
const calculatorController = new CalculatorController(goldCalculatorModel);

// View State
const isLoggedIn = ref(false);
const availableKarats = ref(calculatorController.getAvailableKarats());
const calculatorViewRef = ref<InstanceType<typeof CalculatorView> | null>(null);

// Authentication Handlers
const onLogin = (username: string, password: string) => {
  const result = authController.handleLogin(username, password);
  if (result.success) {
    isLoggedIn.value = true;
  } else {
    alert(result.message);
  }
};

const onRegister = (username: string, password: string) => {
  const result = authController.handleRegister(username, password);
  if (result.success && result.autoLogin) {
    isLoggedIn.value = true;
  } else {
    alert(result.message);
  }
};

const onLogout = () => {
  authController.handleLogout();
  isLoggedIn.value = false;
};

// Calculator Handlers
const onCalculate = (goldRate: number, grams: number, makingCharge: number) => {
  const result = calculatorController.calculatePrice(goldRate, grams, makingCharge);
  
  if (result && calculatorViewRef.value) {
    calculatorViewRef.value.setResult(result);
  } else {
    alert('Please enter valid values!');
  }
};

onMounted(() => {
  isLoggedIn.value = authController.isAuthenticated();
});
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #0f0f0f 0%, #1a1410 50%, #0f0f0f 100%);
  min-height: 100vh;
}

.app {
  min-height: 100vh;
  position: relative;
}
</style>
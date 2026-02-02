<template>
  <div class="auth-container">
    <div class="auth-background">
      <div class="gold-particles">
        <div class="particle" v-for="i in 20" :key="i" :style="{ '--i': i }"></div>
      </div>
      <div class="gold-ornament top-left"></div>
      <div class="gold-ornament top-right"></div>
      <div class="gold-ornament bottom-left"></div>
      <div class="gold-ornament bottom-right"></div>
    </div>
    
    <div class="gold-card" :class="{ 'shake': showError }">
      <div class="gold-header">
        <div class="logo-container">
          <div class="gold-bars">
            <TrendingUp :size="48" :stroke-width="2.5" class="logo-icon" />
          </div>
        </div>
        <h1>Gold Price Calculator</h1>
        <p>Premium gold valuation by karat purity</p>
      </div>
      
      <form @submit.prevent="handleSubmit" class="auth-form">
        <div class="input-wrapper">
          <label for="username">
            <User :size="16" :stroke-width="2" />
            <span>Username</span>
          </label>
          <input
            id="username"
            v-model="username"
            type="text"
            placeholder="Enter your username"
            required
            class="gold-input"
            autocomplete="username"
          />
        </div>
        
        <div class="input-wrapper">
          <label for="password">
            <Lock :size="16" :stroke-width="2" />
            <span>Password</span>
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter your password"
            required
            class="gold-input"
            autocomplete="current-password"
          />
        </div>
        
        <button type="submit" class="gold-button" :disabled="isLoading">
          <span class="button-content">
            <LogIn v-if="!isRegistering" :size="20" :stroke-width="2" />
            <UserPlus v-else :size="20" :stroke-width="2" />
            <span class="button-text">{{ isRegistering ? 'Create Account' : 'Sign In' }}</span>
          </span>
          <span class="button-shine"></span>
        </button>
        
        <div class="divider">
          <span>or</span>
        </div>
        
        <p class="toggle-auth">
          {{ isRegistering ? 'Already have an account?' : "Don't have an account?" }}
          <a @click="toggleMode" class="gold-link">
            {{ isRegistering ? 'Sign In' : 'Create Account' }}
          </a>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { User, Lock, LogIn, UserPlus, TrendingUp } from 'lucide-vue-next';

const emit = defineEmits<{
  login: [username: string, password: string]
  register: [username: string, password: string]
}>();

const username = ref('');
const password = ref('');
const isRegistering = ref(false);
const isLoading = ref(false);
const showError = ref(false);

const handleSubmit = async () => {
  isLoading.value = true;
  
  // Simulate loading
  await new Promise(resolve => setTimeout(resolve, 300));
  
  if (isRegistering.value) {
    emit('register', username.value, password.value);
  } else {
    emit('login', username.value, password.value);
  }
  password.value = '';
  isLoading.value = false;
};

const toggleMode = () => {
  isRegistering.value = !isRegistering.value;
  username.value = '';
  password.value = '';
};
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  overflow: hidden;
}

.auth-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.gold-particles {
  position: absolute;
  width: 100%;
  height: 100%;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: radial-gradient(circle, #ffd700, transparent);
  border-radius: 50%;
  opacity: 0;
  animation: float 8s ease-in-out infinite;
  animation-delay: calc(var(--i) * 0.3s);
}

.particle:nth-child(odd) {
  left: calc(var(--i) * 5%);
  animation-duration: 10s;
}

.particle:nth-child(even) {
  right: calc(var(--i) * 5%);
  animation-duration: 12s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(100vh) scale(0);
    opacity: 0;
  }
  10% {
    opacity: 0.6;
  }
  90% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(-100px) scale(1);
    opacity: 0;
  }
}

.gold-ornament {
  position: absolute;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255, 215, 0, 0.12) 0%, transparent 70%);
  filter: blur(60px);
  animation: pulse-glow 6s ease-in-out infinite;
}

.gold-ornament.top-left {
  top: -150px;
  left: -150px;
}

.gold-ornament.top-right {
  top: -150px;
  right: -150px;
  animation-delay: 1.5s;
}

.gold-ornament.bottom-left {
  bottom: -150px;
  left: -150px;
  animation-delay: 3s;
}

.gold-ornament.bottom-right {
  bottom: -150px;
  right: -150px;
  animation-delay: 4.5s;
}

@keyframes pulse-glow {
  0%, 100% { 
    opacity: 0.4; 
    transform: scale(1);
  }
  50% { 
    opacity: 0.7; 
    transform: scale(1.15);
  }
}

.gold-card {
  background: linear-gradient(145deg, rgba(42, 36, 25, 0.98), rgba(31, 26, 19, 0.98));
  backdrop-filter: blur(20px);
  border-radius: 28px;
  padding: 50px;
  box-shadow: 
    0 25px 70px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(212, 175, 55, 0.4),
    inset 0 1px 0 rgba(255, 215, 0, 0.15);
  border: 2px solid transparent;
  background-clip: padding-box;
  max-width: 500px;
  width: 100%;
  position: relative;
  z-index: 1;
  animation: card-entrance 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes card-entrance {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.gold-card.shake {
  animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97);
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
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
  opacity: 0.5;
  animation: border-glow 4s ease-in-out infinite;
}

@keyframes border-glow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 0.8; }
}

.gold-header {
  text-align: center;
  margin-bottom: 42px;
}

.logo-container {
  margin-bottom: 26px;
  animation: logo-bounce 1s ease-out;
}

@keyframes logo-bounce {
  0% { transform: scale(0) rotate(-180deg); }
  50% { transform: scale(1.1) rotate(0deg); }
  100% { transform: scale(1) rotate(0deg); }
}

.gold-bars {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #ffd700 0%, #f4c430 50%, #d4af37 100%);
  border-radius: 20px;
  box-shadow: 
    0 8px 24px rgba(255, 215, 0, 0.4),
    inset 0 2px 0 rgba(255, 255, 255, 0.4);
  animation: icon-float 3s ease-in-out infinite;
}

@keyframes icon-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.logo-icon {
  color: #1a1a1a;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.gold-header h1 {
  color: #ffd700;
  font-size: 2.4em;
  font-weight: 800;
  margin-bottom: 14px;
  text-shadow: 0 3px 12px rgba(255, 215, 0, 0.5);
  letter-spacing: -0.8px;
  line-height: 1.2;
}

.gold-header p {
  color: #e5c88d;
  font-size: 1.05em;
  font-weight: 500;
  opacity: 0.95;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: slide-in 0.5s ease-out backwards;
}

.input-wrapper:nth-child(1) { animation-delay: 0.1s; }
.input-wrapper:nth-child(2) { animation-delay: 0.2s; }

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.input-wrapper label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #e5c88d;
  font-size: 0.92em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding-left: 4px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.gold-input {
  background: rgba(255, 215, 0, 0.04);
  border: 2px solid rgba(139, 115, 85, 0.5);
  border-radius: 14px;
  padding: 17px 20px;
  color: #ffe6a8;
  font-size: 1.02em;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;
  font-weight: 500;
}

.gold-input:hover {
  border-color: rgba(212, 175, 55, 0.7);
  background: rgba(255, 215, 0, 0.07);
}

.gold-input:focus {
  outline: none;
  border-color: #ffd700;
  background: rgba(255, 215, 0, 0.1);
  box-shadow: 
    0 0 0 4px rgba(255, 215, 0, 0.12),
    0 4px 16px rgba(255, 215, 0, 0.25);
  transform: translateY(-1px);
}

.gold-input::placeholder {
  color: rgba(139, 115, 85, 0.7);
}

.gold-button {
  background: linear-gradient(135deg, #ffd700 0%, #f4c430 50%, #d4af37 100%);
  border: none;
  border-radius: 14px;
  padding: 19px;
  color: #1a1a1a;
  font-size: 1.12em;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 
    0 6px 20px rgba(255, 215, 0, 0.35),
    inset 0 2px 0 rgba(255, 255, 255, 0.35);
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-top: 10px;
  animation: slide-in 0.5s ease-out 0.3s backwards;
}

.button-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  z-index: 1;
}

.button-text {
  position: relative;
  z-index: 1;
}

.button-shine {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent 30%,
    rgba(255, 255, 255, 0.4) 50%,
    transparent 70%
  );
  transform: rotate(45deg);
  transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

.gold-button:hover {
  transform: translateY(-3px);
  box-shadow: 
    0 8px 28px rgba(255, 215, 0, 0.5),
    0 3px 10px rgba(255, 215, 0, 0.3),
    inset 0 2px 0 rgba(255, 255, 255, 0.45);
}

.gold-button:hover .button-shine {
  left: 100%;
}

.gold-button:active {
  transform: translateY(-1px);
}

.gold-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 6px 0;
  animation: fade-in 0.5s ease-out 0.4s backwards;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid rgba(139, 115, 85, 0.4);
}

.divider span {
  padding: 0 18px;
  color: rgba(229, 200, 141, 0.8);
  font-size: 0.88em;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.toggle-auth {
  text-align: center;
  color: #e5c88d;
  font-size: 0.98em;
  line-height: 1.6;
  font-weight: 500;
  animation: fade-in 0.5s ease-out 0.5s backwards;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.gold-link {
  color: #ffd700;
  cursor: pointer;
  text-decoration: none;
  margin-left: 6px;
  font-weight: 700;
  transition: all 0.3s;
  border-bottom: 2px solid transparent;
  text-shadow: 0 1px 3px rgba(255, 215, 0, 0.3);
}

.gold-link:hover {
  border-bottom-color: #ffd700;
  text-shadow: 0 0 12px rgba(255, 215, 0, 0.6);
  letter-spacing: 0.5px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .gold-card {
    padding: 42px 32px;
    max-width: 100%;
  }
  
  .gold-header h1 {
    font-size: 2em;
  }
  
  .gold-header p {
    font-size: 0.96em;
  }
  
  .gold-bars {
    width: 70px;
    height: 70px;
  }
  
  .logo-icon {
    width: 42px;
    height: 42px;
  }
}

@media (max-width: 480px) {
  .auth-container {
    padding: 16px;
  }
  
  .gold-card {
    padding: 36px 26px;
  }
  
  .gold-header h1 {
    font-size: 1.75em;
  }
  
  .gold-header p {
    font-size: 0.92em;
  }
  
  .gold-bars {
    width: 64px;
    height: 64px;
  }
  
  .logo-icon {
    width: 38px;
    height: 38px;
  }
  
  .gold-input {
    padding: 15px 18px;
    font-size: 0.98em;
  }
  
  .gold-button {
    padding: 17px;
    font-size: 1em;
  }
}
</style>
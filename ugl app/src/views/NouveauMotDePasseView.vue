<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="page">
    <div class="icone-container">
      <span class="cadenas">🔒</span>
      <span class="refresh">🔄</span>
    </div>

    <div class="form">
      <input type="password" placeholder="Nouveau mot de passe" class="input" />
      <input type="password" placeholder="Comfirmer ce mot de passe" class="input" />
    </div>

    <button class="btn-dark" @click="router.push('/connecter')">Reinitialiser</button>

    <div class="triangle-decor">
      <div class="tri t1"></div>
      <div class="tri t2"></div>
      <div class="tri t3"></div>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 28px;
  background: white;
  gap: 32px;
  position: relative;
  overflow: hidden;
}

.icone-container {
  position: relative;
  width: 160px;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cadenas {
  font-size: 90px;
}

.refresh {
  position: absolute;
  font-size: 44px;
  top: 8px;
  right: 8px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 360px;
}

.input {
  padding: 16px 18px;
  border: 2px solid #1a6bbf;
  border-radius: 14px;
  font-size: 16px;
  outline: none;
  width: 100%;
  color: #333;
}

.input::placeholder { color: #bbb; }

.btn-dark {
  padding: 18px 40px;
  background: #0d1b3c;
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  max-width: 360px;
}

.btn-dark:hover { opacity: 0.9; }

.triangle-decor {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 160px;
  height: 160px;
}

.tri {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
}

.t1 { border-width: 0 0 130px 130px; border-color: transparent transparent #f5e62a transparent; }
.t2 { border-width: 0 0 100px 100px; border-color: transparent transparent rgba(245,230,42,0.4) transparent; bottom: 10px; right: 10px; }
.t3 { border-width: 0 0 70px 70px; border-color: transparent transparent rgba(245,230,42,0.2) transparent; bottom: 20px; right: 20px; }
</style>

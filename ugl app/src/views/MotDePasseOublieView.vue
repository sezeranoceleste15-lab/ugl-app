<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="page">
    <button class="back" @click="router.push('/connecter')">←</button>

    <img src="/WhatsApp Image 2026-06-16 at 19.20.58.jpeg" alt="Logo UGL" class="logo" />

    <p class="subtitle">Veuillez fournir les<br />informations suivantes</p>

    <div class="form">
      <input type="text" placeholder="Matricule" class="input" />
      <input type="email" placeholder="Email" class="input" />
    </div>

    <button class="btn-dark" @click="router.push('/verification-code')">Continuer ›</button>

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
  padding: 32px 28px 40px;
  background: white;
  gap: 24px;
  position: relative;
  overflow: hidden;
}

.back {
  align-self: flex-start;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #eee;
  border: none;
  font-size: 20px;
  cursor: pointer;
}

.logo {
  width: 150px;
  height: 150px;
  object-fit: contain;
  border-radius: 50%;
}

.subtitle {
  text-align: center;
  color: #999;
  font-size: 16px;
  line-height: 1.6;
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

.t1 {
  border-width: 0 0 130px 130px;
  border-color: transparent transparent #f5e62a transparent;
}

.t2 {
  border-width: 0 0 100px 100px;
  border-color: transparent transparent rgba(245,230,42,0.4) transparent;
  bottom: 10px;
  right: 10px;
}

.t3 {
  border-width: 0 0 70px 70px;
  border-color: transparent transparent rgba(245,230,42,0.2) transparent;
  bottom: 20px;
  right: 20px;
}
</style>

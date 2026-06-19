<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="page">
    <div class="carte">
      <img
        src="/WhatsApp Image 2026-06-16 at 19.20.58.jpeg"
        alt="Logo UGL"
        class="logo"
      />

      <div class="boutons">
        <button class="btn inscrire" @click="router.push('/inscrire')">
          S'inscrire
        </button>
        <button class="btn connecter" @click="router.push('/connecter')">
          Se connecter
        </button>
      </div>

      <p class="aide">
        Besoin d'aide ?
        <span class="lien" @click="router.push('/aide')">ici</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
}

.carte {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 40px 32px;
  background-color: white;
  border: 2px solid #b0b0b0;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  width: 320px;
}

.logo {
  width: 160px;
  height: 160px;
  object-fit: contain;
  border-radius: 12px;
}

.boutons {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.btn {
  padding: 16px;
  font-size: 18px;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: opacity 0.2s;
  width: 100%;
}

.btn:hover {
  opacity: 0.85;
}

.inscrire {
  background-color: #1a6bbf;
  color: white;
}

.connecter {
  background-color: #e0e0e0;
  color: #333;
}

.aide {
  font-size: 15px;
  color: #555;
  text-align: center;
}

.lien {
  color: #1a6bbf;
  text-decoration: underline;
  cursor: pointer;
}
</style>

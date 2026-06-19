<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="page">
    <img src="/WhatsApp Image 2026-06-16 at 19.20.58.jpeg" alt="Logo UGL" class="logo" />

    <p class="subtitle">Utiliser vos identifiant<br />pour se connecter</p>

    <div class="form">
      <input type="text" placeholder="Matricule" class="input" />
      <input type="password" placeholder="Mot de passe" class="input" />
    </div>

    <div class="boutons">
      <button class="btn-dark">Se connecter</button>
      <button class="btn-outline" @click="router.push('/inscrire')">S'inscrire</button>
    </div>

    <p class="oublie">
      Mot de passe oublié?
      <span class="lien" @click="router.push('/mot-de-passe-oublie')">Cliquer ici.</span>
    </p>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 28px 40px;
  background: white;
  gap: 22px;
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

.input::placeholder {
  color: #bbb;
}

.boutons {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  max-width: 360px;
}

.btn-dark {
  padding: 18px;
  background: #0d1b3c;
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
}

.btn-outline {
  padding: 18px;
  background: white;
  color: #0d1b3c;
  border: 2px solid #0d1b3c;
  border-radius: 50px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
}

.btn-dark:hover { opacity: 0.9; }
.btn-outline:hover { background: #f0f0f0; }

.oublie {
  color: #999;
  font-size: 14px;
  text-align: center;
}

.lien {
  color: #0d1b3c;
  font-weight: bold;
  text-decoration: underline;
  cursor: pointer;
}
</style>

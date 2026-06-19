<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const codes = ref(['', '', '', ''])
const inputs = ref<HTMLInputElement[]>([])

function onInput(index: number, e: Event) {
  const val = (e.target as HTMLInputElement).value
  codes.value[index] = val.slice(-1)
  if (val && index < 3) inputs.value[index + 1]?.focus()
}

function onKeydown(index: number, e: KeyboardEvent) {
  if (e.key === 'Backspace' && !codes.value[index] && index > 0) {
    inputs.value[index - 1]?.focus()
  }
}
</script>

<template>
  <div class="page">
    <button class="back" @click="router.push('/mot-de-passe-oublie')">←</button>

    <div class="icone-container">
      <div class="icone-doc">
        <span class="doc">📋</span>
        <span class="stylo">✏️</span>
      </div>
    </div>

    <p class="texte">Une code de verification a été<br />envoyer dans votre email.</p>

    <div class="code-section">
      <p class="code-label">Taper ce code ici:</p>
      <div class="cases">
        <input
          v-for="(_, i) in codes"
          :key="i"
          :ref="el => { if (el) inputs[i] = el as HTMLInputElement }"
          v-model="codes[i]"
          type="text"
          maxlength="1"
          class="case"
          @input="onInput(i, $event)"
          @keydown="onKeydown(i, $event)"
        />
      </div>
    </div>

    <button class="btn-dark" @click="router.push('/nouveau-mot-de-passe')">Continuer ›</button>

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
  gap: 28px;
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

.icone-container {
  position: relative;
  width: 140px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icone-doc {
  font-size: 80px;
  position: relative;
}

.stylo {
  position: absolute;
  font-size: 40px;
  bottom: -4px;
  right: -10px;
}

.texte {
  text-align: center;
  color: #666;
  font-size: 16px;
  line-height: 1.6;
}

.code-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  max-width: 360px;
}

.code-label {
  font-size: 18px;
  font-weight: bold;
  color: #111;
}

.cases {
  display: flex;
  gap: 16px;
}

.case {
  width: 64px;
  height: 64px;
  border: none;
  border-radius: 10px;
  background: #e8e8e8;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  outline: none;
  color: #333;
}

.case:focus {
  background: #d0d8ff;
}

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

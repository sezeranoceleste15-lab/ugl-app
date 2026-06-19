<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const etape = ref(1)
const totalEtapes = 4

const form = ref({
  nom: '', prenom: '', genre: '', dateNaissance: '', nationalite: '', etablissement: '',
  noteExetat: '', telephone: '', email: '', nomMere: '', nomPere: '',
  originesProvince: '', commune: '', colline: '', adresseProvince: '', adresseEmail: '',
  carteId: null as File | null,
  photoPassport: null as File | null,
})

const carteIdNom = ref('')
const photoPassportNom = ref('')

function suivant() {
  if (etape.value < totalEtapes) etape.value++
}

function retour() {
  if (etape.value > 1) etape.value--
  else router.push('/')
}

function handleCarteId(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (f) { form.value.carteId = f; carteIdNom.value = f.name }
}

function handlePhoto(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (f) { form.value.photoPassport = f; photoPassportNom.value = f.name }
}
</script>

<template>
  <div class="page">
    <!-- Header -->
    <div class="header">
      <button class="back" @click="retour">←</button>
      <h1 class="titre">Inscription</h1>
    </div>

    <!-- Étape 1 -->
    <div v-if="etape === 1" class="contenu">
      <h2 class="section">Informations personnelles</h2>
      <div class="form">
        <input v-model="form.nom" type="text" placeholder="Nom" class="input" />
        <input v-model="form.prenom" type="text" placeholder="Prenom" class="input" />
        <select v-model="form.genre" class="input">
          <option value="" disabled selected>Genre</option>
          <option value="M">Masculin</option>
          <option value="F">Féminin</option>
        </select>
        <div class="date-wrapper">
          <input v-model="form.dateNaissance" type="date" class="input" />
        </div>
        <input v-model="form.nationalite" type="text" placeholder="Nationnalite" class="input" />
        <input v-model="form.etablissement" type="text" placeholder="Etablissement secondaire" class="input" />
      </div>
    </div>

    <!-- Étape 2 -->
    <div v-else-if="etape === 2" class="contenu">
      <h2 class="section">Informations personnelles</h2>
      <div class="form">
        <input v-model="form.noteExetat" type="number" placeholder="Note obtenue à l'exetat" class="input" />
        <input v-model="form.telephone" type="tel" placeholder="Telephone" class="input" />
        <input v-model="form.email" type="email" placeholder="Amail" class="input" />
      </div>
      <h2 class="section mt">Parents</h2>
      <div class="form">
        <input v-model="form.nomMere" type="text" placeholder="Nom du mère" class="input" />
        <input v-model="form.nomPere" type="text" placeholder="Nom du père" class="input" />
      </div>
    </div>

    <!-- Étape 3 -->
    <div v-else-if="etape === 3" class="contenu">
      <h2 class="section">Origines</h2>
      <div class="form">
        <input v-model="form.originesProvince" type="text" placeholder="Province" class="input" />
        <input v-model="form.commune" type="text" placeholder="Commune" class="input" />
        <select v-model="form.colline" class="input">
          <option value="" disabled selected>Colline</option>
        </select>
      </div>
      <h2 class="section mt">Adresse actuelle</h2>
      <div class="form">
        <input v-model="form.adresseProvince" type="text" placeholder="Province" class="input" />
        <input v-model="form.adresseEmail" type="email" placeholder="Email" class="input" />
      </div>
    </div>

    <!-- Étape 4 -->
    <div v-else-if="etape === 4" class="contenu">
      <h2 class="section">Fichiers</h2>
      <div class="form">
        <label class="upload-box">
          <span class="upload-icone">&#8679;</span>
          <span class="upload-label">{{ carteIdNom || 'Carte national ID' }}</span>
          <input type="file" accept="image/*,application/pdf" @change="handleCarteId" hidden />
        </label>
        <label class="upload-box photo-box">
          <span class="photo-icone">&#9112;</span>
          <strong>{{ photoPassportNom || 'Photo passport' }}</strong>
          <span class="choisir-btn">Choisir un photo</span>
          <input type="file" accept="image/*" @change="handlePhoto" hidden />
        </label>
      </div>
    </div>

    <!-- Points de progression -->
    <div class="points">
      <span v-for="i in totalEtapes" :key="i" :class="['point', { actif: i === etape }]"></span>
    </div>

    <!-- Bouton -->
    <button v-if="etape < 4" class="btn-dark" @click="suivant">Suivant ›</button>
    <button v-else class="btn-dark" @click="router.push('/')">S'inscrire ✓</button>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 24px 24px 40px;
  background: white;
  gap: 16px;
}

.header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 4px;
}

.back {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #eee;
  border: none;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.titre {
  font-size: 22px;
  font-weight: bold;
  color: #111;
}

.section {
  font-size: 17px;
  font-weight: bold;
  color: #111;
  margin-bottom: 8px;
}

.mt { margin-top: 16px; }

.contenu {
  flex: 1;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.input {
  padding: 16px 18px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  font-size: 15px;
  outline: none;
  width: 100%;
  color: #333;
  background: white;
  appearance: auto;
}

.input::placeholder { color: #bbb; }
.input:focus { border-color: #1a6bbf; }

select.input { color: #bbb; }
select.input:valid { color: #333; }

.date-wrapper { position: relative; }

.upload-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 32px 20px;
  background: #e8f0fe;
  border: 2px dashed #aaa;
  border-radius: 14px;
  cursor: pointer;
  text-align: center;
  color: #444;
  font-size: 15px;
}

.upload-icone {
  font-size: 32px;
  color: #555;
}

.upload-label { font-size: 15px; color: #555; }

.photo-box { background: #f9f9f9; }

.photo-icone {
  font-size: 32px;
  color: #777;
}

.choisir-btn {
  padding: 10px 24px;
  background: #0d1b3c;
  color: white;
  border-radius: 50px;
  font-size: 14px;
  font-weight: bold;
  margin-top: 4px;
}

.points {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 8px 0;
}

.point {
  width: 28px;
  height: 6px;
  border-radius: 3px;
  background: #ddd;
}

.point.actif {
  background: #0d1b3c;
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
  margin-top: auto;
}

.btn-dark:hover { opacity: 0.9; }
</style>

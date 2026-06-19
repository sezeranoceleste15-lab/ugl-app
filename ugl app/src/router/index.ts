import { createRouter, createWebHistory } from 'vue-router'
import AccueilView from '../views/AccueilView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: AccueilView },
    { path: '/inscrire', component: () => import('../views/InscrireView.vue') },
    { path: '/connecter', component: () => import('../views/ConnecterView.vue') },
    { path: '/aide', component: () => import('../views/AideView.vue') },
    { path: '/mot-de-passe-oublie', component: () => import('../views/MotDePasseOublieView.vue') },
    { path: '/verification-code', component: () => import('../views/VerificationCodeView.vue') },
    { path: '/nouveau-mot-de-passe', component: () => import('../views/NouveauMotDePasseView.vue') },
  ],
})

export default router

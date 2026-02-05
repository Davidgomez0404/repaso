<template>
  <div>
    <h1>Perfil</h1>
    <p v-if="user">Email: <strong>{{ user.email }}</strong></p>
    <button @click="handleLogout">Cerrar sesión</button>

    <hr />
    <h2>Mis favoritos</h2>
    <p v-if="favorites.length===0">No tienes favoritos aún</p>

    <div v-else class="grid">
      <div v-for="fav in favorites" :key="fav.id" class="card">
        <img :src="fav.image" :alt="fav.name" />
        <h3>{{ fav.name }}</h3>
        <button @click="removeFavorite(fav)">Eliminar</button>
      </div>
    </div>

    <router-link to="/">Volver a Home</router-link>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useFavoritesStore } from '@/stores/favorites'

const authStore = useAuthStore()
const favoritesStore = useFavoritesStore()

const user = computed(() => authStore.user)
const favorites = computed(() => favoritesStore.favorites)

onMounted(() => favoritesStore.fetchFavorites())

const handleLogout = () => authStore.logout()
const removeFavorite = (fav) => favoritesStore.removeFavorite(fav)
</script>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(150px,1fr)); gap: 1rem; }
.card { border:1px solid #ccc; padding:0.5rem; text-align:center; border-radius:8px; }
img { width:100%; border-radius:8px; }
</style>

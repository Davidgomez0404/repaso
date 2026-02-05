<template>
  <div>
    <h1>Personajes</h1>
    <p v-if="charactersStore.loading">Cargando personajes...</p>

    <div v-else class="grid">
      <div v-for="char in charactersStore.characters" :key="char.id" class="card">
        <img :src="char.image" :alt="char.name" />
        <h3>{{ char.name }}</h3>
        <button @click="addFavorite(char)">Añadir a favoritos</button>
      </div>
    </div>

    <router-link to="/profile">Ir a Perfil</router-link>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCharactersStore } from '@/stores/characters'
import { useFavoritesStore } from '@/stores/favorites'

const charactersStore = useCharactersStore()
const favoritesStore = useFavoritesStore()

onMounted(() => charactersStore.fetchCharacters())
const addFavorite = (char) => favoritesStore.addFavorite(char)
</script>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(150px,1fr)); gap: 1rem; }
.card { border:1px solid #ccc; padding:0.5rem; text-align:center; border-radius:8px; }
img { width:100%; border-radius:8px; }
</style>

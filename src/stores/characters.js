import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const useCharactersStore = defineStore('characters', () => {
  const characters = ref([])
  const loading = ref(false)

  const fetchCharacters = async () => {
    loading.value = true
    const res = await axios.get('https://rickandmortyapi.com/api/character')
    characters.value = res.data.results
    loading.value = false
  }

  return { characters, loading, fetchCharacters }
})

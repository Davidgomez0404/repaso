import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db } from '@/firebase'
import { doc, setDoc, collection, getDocs, query, where, deleteDoc } from 'firebase/firestore'
import { useAuthStore } from './auth'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref([])
  const authStore = useAuthStore()

  const addFavorite = async (char) => {
    const uid = authStore.user.uid
    await setDoc(doc(db, 'favorites', uid + '_' + char.id), {
      userId: uid,
      id: char.id,
      name: char.name,
      image: char.image
    })
    favorites.value.push(char)
  }

  const fetchFavorites = async () => {
    const uid = authStore.user.uid
    const q = query(collection(db, 'favorites'), where('userId', '==', uid))
    const docs = await getDocs(q)
    favorites.value = docs.docs.map(d => d.data())
  }

  const removeFavorite = async (fav) => {
    await deleteDoc(doc(db, 'favorites', fav.userId + '_' + fav.id))
    favorites.value = favorites.value.filter(f => f.id !== fav.id)
  }

  return { favorites, addFavorite, fetchFavorites, removeFavorite }
})

import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import { auth } from '@/firebase'
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendEmailVerification,
  onAuthStateChanged
} from 'firebase/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)
  const router = useRouter()

  // Mantener sesión persistente
  onAuthStateChanged(auth, (currentUser) => {
    if (currentUser) {
      user.value = currentUser
      isAuthenticated.value = currentUser.emailVerified
    } else {
      user.value = null
      isAuthenticated.value = false
    }
  })

  const register = async (email, password) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password)
      user.value = res.user
      isAuthenticated.value = false
      await sendEmailVerification(res.user)
      alert('Revisa tu correo para verificar tu cuenta')
      router.push('/login')
    } catch (err) {
      // Manejo de errores más comunes
      if (err.code === 'auth/email-already-in-use') {
        alert('El email ya está en uso')
      } else if (err.code === 'auth/invalid-email') {
        alert('Email no válido')
      } else if (err.code === 'auth/weak-password') {
        alert('La contraseña debe tener al menos 6 caracteres')
      } else {
        alert('Error: ' + err.message)
      }
    }
  }

  const login = async (email, password) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password)
      if (res.user.emailVerified) {
        user.value = res.user
        isAuthenticated.value = true
        router.push('/')
      } else {
        user.value = res.user
        isAuthenticated.value = false
        alert('Debes verificar tu correo antes de entrar')
      }
    } catch (err) {
      // Manejo de errores comunes en login
      if (err.code === 'auth/user-not-found') {
        alert('Usuario no encontrado')
      } else if (err.code === 'auth/wrong-password') {
        alert('Contraseña incorrecta')
      } else if (err.code === 'auth/invalid-email') {
        alert('Email no válido')
      } else {
        alert('Error: ' + err.message)
      }
    }
  }

  const logout = async () => {
    await signOut(auth)
    user.value = null
    isAuthenticated.value = false
    router.push('/login')
  }

  return { user, isAuthenticated, register, login, logout }
})

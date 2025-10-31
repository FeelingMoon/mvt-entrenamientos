import { ref } from 'vue'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@/firebase/config'
import type { Entrenamiento } from '@/types/entrenamiento'

export function useEntrenamientos() {
  const entrenamientos = ref<Entrenamiento[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Escuchar cambios en tiempo real
  const cargarEntrenamientos = () => {
    loading.value = true
    const q = query(collection(db, 'entrenamientos'), orderBy('fecha', 'desc'))

    onSnapshot(
      q,
      (snapshot) => {
        entrenamientos.value = snapshot.docs.map(
          (doc) =>
            ({
              id: doc.id,
              ...doc.data(),
            }) as Entrenamiento,
        )
        loading.value = false
      },
      (err) => {
        error.value = err.message
        loading.value = false
      },
    )
  }

  // Agregar entrenamiento
  const agregarEntrenamiento = async (entrenamiento: Omit<Entrenamiento, 'id'>) => {
    try {
      loading.value = true
      await addDoc(collection(db, 'entrenamientos'), {
        ...entrenamiento,
        createdAt: Timestamp.now(),
      })
      error.value = null
    } catch (err) {
      error.value = (err as Error).message
    } finally {
      loading.value = false
    }
  }

  // Actualizar entrenamiento
  const actualizarEntrenamiento = async (id: string, datos: Partial<Entrenamiento>) => {
    try {
      loading.value = true
      const docRef = doc(db, 'entrenamientos', id)
      await updateDoc(docRef, datos)
      error.value = null
    } catch (err) {
      error.value = (err as Error).message
    } finally {
      loading.value = false
    }
  }

  // Eliminar entrenamiento
  const eliminarEntrenamiento = async (id: string) => {
    try {
      loading.value = true
      await deleteDoc(doc(db, 'entrenamientos', id))
      error.value = null
    } catch (err) {
      error.value = (err as Error).message
    } finally {
      loading.value = false
    }
  }

  return {
    entrenamientos,
    loading,
    error,
    cargarEntrenamientos,
    agregarEntrenamiento,
    actualizarEntrenamiento,
    eliminarEntrenamiento,
  }
}

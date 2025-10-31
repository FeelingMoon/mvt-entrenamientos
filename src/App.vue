<script setup lang="ts">
import { onMounted, ref } from 'vue'
import FormularioEntrenamiento from './components/FormularioEntrenamiento.vue'
import ListaEntrenamientos from './components/ListaEntrenamientos.vue'
import { useEntrenamientos } from './composables/useEntrenamientos'
import type { Entrenamiento } from './types/entrenamiento'
import '@/assets/app.css'

const {
  entrenamientos,
  loading,
  error,
  cargarEntrenamientos,
  agregarEntrenamiento,
  actualizarEntrenamiento,
  eliminarEntrenamiento,
} = useEntrenamientos()

const entrenamientoEditando = ref<Entrenamiento>()

onMounted(() => {
  cargarEntrenamientos()
})

const handleGuardar = async (datos: Omit<Entrenamiento, 'id'>) => {
  if (entrenamientoEditando.value?.id) {
    await actualizarEntrenamiento(entrenamientoEditando.value.id, datos)
    entrenamientoEditando.value = undefined
  } else {
    await agregarEntrenamiento(datos)
  }
}

const handleEditar = (entrenamiento: Entrenamiento) => {
  entrenamientoEditando.value = entrenamiento
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleCancelar = () => {
  entrenamientoEditando.value = undefined
}

const handleEliminar = async (id: string) => {
  if (confirm('¿Estás seguro de eliminar este entrenamiento?')) {
    await eliminarEntrenamiento(id)
  }
}
</script>

<template>
  <div class="app-container">
    <header>
      <h1>🏃 Registro de Entrenamientos</h1>
      <p>My Virtual Trainer</p>
    </header>

    <main>
      <div v-if="error" class="error">⚠️ Error: {{ error }}</div>

      <FormularioEntrenamiento
        :entrenamiento="entrenamientoEditando"
        @guardar="handleGuardar"
        @cancelar="handleCancelar"
      />

      <ListaEntrenamientos
        :entrenamientos="entrenamientos"
        :loading="loading"
        @editar="handleEditar"
        @eliminar="handleEliminar"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Entrenamiento } from '@/types/entrenamiento'
import '@/assets/formularioe.css'

const props = defineProps<{
  entrenamiento?: Entrenamiento
}>()

const emit = defineEmits<{
  guardar: [entrenamiento: Omit<Entrenamiento, 'id'>]
  cancelar: []
}>()

const fecha = ref('')
const duracion = ref<number | null>(null)
const distancia = ref<number | null>(null)

// Si hay un entrenamiento para editar, cargar datos
watch(
  () => props.entrenamiento,
  (nuevo) => {
    if (nuevo) {
      fecha.value = nuevo.fecha
      duracion.value = nuevo.duracion
      distancia.value = nuevo.distancia
    }
  },
  { immediate: true },
)

const limpiarFormulario = () => {
  fecha.value = ''
  duracion.value = null
  distancia.value = null
}

const guardar = () => {
  if (!fecha.value || !duracion.value || !distancia.value) {
    alert('Todos los campos son obligatorios')
    return
  }

  emit('guardar', {
    fecha: fecha.value,
    duracion: duracion.value,
    distancia: distancia.value,
  })

  if (!props.entrenamiento) {
    limpiarFormulario()
  }
}

const cancelar = () => {
  limpiarFormulario()
  emit('cancelar')
}
</script>

<template>
  <div class="formulario-container">
    <h2>{{ entrenamiento ? 'Editar' : 'Registrar' }} Entrenamiento</h2>

    <form @submit.prevent="guardar">
      <div class="form-group">
        <label for="fecha">Fecha:</label>
        <input id="fecha" v-model="fecha" type="date" required />
      </div>

      <div class="form-group">
        <label for="duracion">Duración (minutos):</label>
        <input id="duracion" v-model.number="duracion" type="number" min="1" required />
      </div>

      <div class="form-group">
        <label for="distancia">Distancia (km):</label>
        <input
          id="distancia"
          v-model.number="distancia"
          type="number"
          min="0.1"
          step="0.1"
          required
        />
      </div>

      <div class="botones">
        <button type="submit" class="btn-guardar">
          {{ entrenamiento ? 'Actualizar' : 'Guardar' }}
        </button>
        <button v-if="entrenamiento" type="button" class="btn-cancelar" @click="cancelar">
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Entrenamiento } from '@/types/entrenamiento'
import '@/assets/listae.css'

defineProps<{
  entrenamientos: Entrenamiento[]
  loading: boolean
}>()

const emit = defineEmits<{
  editar: [entrenamiento: Entrenamiento]
  eliminar: [id: string]
}>()
</script>

<template>
  <div class="lista-container">
    <h2>Historial de Entrenamientos</h2>

    <div v-if="loading" class="loading">Cargando...</div>

    <div v-else-if="entrenamientos.length === 0" class="vacio">
      No hay entrenamientos registrados
    </div>

    <div v-else class="cards-grid">
      <div v-for="entrenamiento in entrenamientos" :key="entrenamiento.id" class="card">
        <div class="card-header">
          <span class="fecha">📅 {{ entrenamiento.fecha }}</span>
          <div class="acciones">
            <button
              class="btn-icon btn-editar"
              @click="emit('editar', entrenamiento)"
              title="Editar"
            >
              ✏️
            </button>
            <button
              class="btn-icon btn-eliminar"
              @click="emit('eliminar', entrenamiento.id!)"
              title="Eliminar"
            >
              🗑️
            </button>
          </div>
        </div>

        <div class="card-body">
          <div class="stat">
            <span class="label">⏱️ Duración:</span>
            <span class="valor">{{ entrenamiento.duracion }} min</span>
          </div>
          <div class="stat">
            <span class="label">🏃 Distancia:</span>
            <span class="valor">{{ entrenamiento.distancia }} km</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

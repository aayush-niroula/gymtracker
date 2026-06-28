<script setup lang="ts">
import { useWorkoutStore } from '@/store/workoutStore';

const workoutStore = useWorkoutStore();
</script>

<template>
  <div class="card">
    <h3>Tips & Tricks</h3>
    <p class="tip">{{ workoutStore.randomFact }}</p>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>
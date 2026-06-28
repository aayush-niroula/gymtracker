<script setup lang="ts">
import { useWorkoutStore } from '@/store/workoutStore';

const workoutStore = useWorkoutStore();
</script>

<template>
  <div class="card">
    <h3>Workout Rules</h3>
    <ul>
      <li v-for="(workout, index) in workoutStore.workouts" :key="index">
        Day {{ index + 1 }}: {{ workout.workout?.length || 0 }} exercises
      </li>
    </ul>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.card ul {
  padding-left: 1.5rem;
}
.card li {
  margin-bottom: 0.25rem;
}
</style>
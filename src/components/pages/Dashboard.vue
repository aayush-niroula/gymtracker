<script setup>
import Grid from '../Grid.vue';
import { useWorkoutStore } from '@/store/workoutStore.ts';
import { useRouter } from 'vue-router';

const workoutStore = useWorkoutStore()
const router = useRouter()

function startWorkout() {
  const savedDay = localStorage.getItem('selectedWorkout')
  if (savedDay !== null) {
    workoutStore.setWorkout(parseInt(savedDay))
  }
  router.push('/workout')
}
</script>

<template>
    <section id="dashboard">
        <div class="card tip-container">
            <h2>Welcome gym freaks</h2>
            <div>
                <p class="tip"><strong>Daily Tip</strong><br> {{ workoutStore.randomFact }}</p>
            </div>
            <button @click="startWorkout">Start Workout &rarr;</button>
        </div>
        <br>
        <Grid/>
    </section>

</template>

<style scoped>
.tip-container,.tip-container div,#dashboard {
display: flex;
}
.tip-container,#dashboard {
flex-direction: column;
}
#dashboard {
    gap: 2 rem;
}
.tip-container{
    gap:0.5 rem
}

@media(min-width:640px){
    .tip-container{
        gap:1rem;
    }
}
</style>
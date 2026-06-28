<script setup lang="ts">
import { useWorkoutStore } from '@/store/workoutStore.ts';
import { useRouter } from 'vue-router';
import { computed } from 'vue';

const workoutStore = useWorkoutStore()
const router = useRouter()

const workoutTypes = ["Push","Pull","Legs"]

const workoutDays = computed(() => Object.entries(workoutStore.workouts))

function selectWorkout(index: number) {
  workoutStore.setWorkout(index as Parameters<typeof workoutStore.setWorkout>[0])
  localStorage.setItem('selectedWorkout', index.toString())
  router.push('/workout')
}
</script>

<template>
    <section id="grid">
     <button :key="index" v-for="(workout, index) in workoutDays" class="card-button plan-card" @click="selectWorkout(index)">
       <div >
         <p>Day {{ index < 9 ? "0"+(index +1) : index +1 }}</p>
         <i class="fa-solid fa-dumbbell" v-if="index%3 ==0"></i>
         <i class="fa-solid fa-weight-hanging" v-if="index % 3 ==1"></i>
         <i class="fa-solid fa-bolt" v-if="index % 3 ==2"></i>
       </div>
       <h3>{{ workoutTypes[index % 3]}}</h3>
     </button>
    </section>
</template>

<style scoped>
#grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 1rem;
}
#grid button{
  width: 100%;
}
.plan-card{
display: flex;
flex-direction: column;
}
.plan-card div{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.plan-card div p {
  text-align: left;
}

@media(min-width:640px){
  #grid{
    grid-template-columns: repeat(4,minmax(0,1fr));
  }
}
</style>
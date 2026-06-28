<script setup>
import Portal from "../Portal.vue";
import { computed, ref, onMounted, watch } from "vue";
import { useWorkoutStore } from "@/store/workoutStore.ts";
import { useRouter } from 'vue-router';

const workoutStore = useWorkoutStore()
const router = useRouter()

const workoutTypes = ["Push","Pull","Legs"]

const workout = computed(()=>workoutStore.currentWorkout.workout)
const warmup = computed(()=>workoutStore.currentWorkout.warmup)
const workoutType = computed(()=>workoutTypes[workoutStore.selectedWorkout % 3])

const weights = ref({})

function handleCloseModal(){
  workoutStore.closeExercise()
}

function saveWorkout(){
  const workoutData = { ...weights.value }
  localStorage.setItem(`workout-${workoutStore.selectedWorkout}`, JSON.stringify(workoutData))
  router.push('/dashboard')
}

function loadWorkoutData() {
  const saved = localStorage.getItem(`workout-${workoutStore.selectedWorkout}`)
  if (saved) {
    weights.value = JSON.parse(saved)
  }
}

onMounted(() => {
  loadWorkoutData()
})

watch(() => workoutStore.selectedWorkout, loadWorkoutData)
</script>
<template>
  <Portal v-if="workoutStore.selectedExercise" :handleCloseModal="handleCloseModal">
    <div class="excercise-description">
      <h4>{{workoutStore.selectedExercise}}</h4>
      <div>
      <small>Description</small>
        <p>{{ workoutStore.exerciseDescription }}</p>
      </div>
      <button @click="handleCloseModal">Close <i class="fa-solid fa-xmark"></i></button>
    </div>
  </Portal>
  <section id="workout-card">
    <div class="plan-card card">
      <div class="plan-card-header">
        <p>Day {{
  workoutStore.selectedWorkout < 9
    ? "0" + (workoutStore.selectedWorkout + 1)
    : workoutStore.selectedWorkout + 1
}}</p>
        <i class="fa-solid fa-dumbbell" v-if="workoutType === 'Push'"></i>
        <i class="fa-solid fa-weight-hanging" v-if="workoutType === 'Pull'"></i>
        <i class="fa-solid fa-bolt" v-if="workoutType === 'Legs'"></i>
      </div>
      <h2>{{ workoutType }} Workout</h2>
    </div>

    <div class="workout-grid">
      <h4 class="grid-name">Warmup</h4>
      <h6>Sets</h6>
      <h6>Reps</h6>
      <h6 class="grid-weights">Weights</h6>
      <div class="workout-grid-row" v-for="(w, id) in warmup" :key="id">
        <div class="grid-name">
          <p>{{ w.name }}</p>
          <button @click="workoutStore.setExercise(w.name)"><i class="fa-regular fa-circle-question"></i></button>
        </div>
        <p>{{ w.sets }}</p>
        <p>{{ w.reps }}</p>
        <input type="text" class="grid-weights" placeholder="14kg" disabled />
      </div>

      <div class="workout-grid-line">
        <h4 class="grid-name">Workout</h4>
        <h6>Sets</h6>
        <h6>Reps</h6>
         <h6 class="grid-weights">Weights</h6>
      </div>
      <div class="workout-grid-row" v-for="(w, id) in workout" :key="id">
        <div class="grid-name">
          <p>{{ w.name }}</p>
          <button @click="workoutStore.setExercise(w.name)"><i class="fa-regular fa-circle-question"></i></button>
        </div>
        <p>{{ w.sets }}</p>
        <p>{{ w.reps }}</p>
        <input type="text" class="grid-weights" placeholder="14kg" v-model="weights[w.name]" />
      </div>
    </div>

    <div class="card workout-btns">
      <button @click="saveWorkout"><i class="fa-solid fa-save"></i> Save & Exit</button>
      <button>Complete <i class="fa-solid fa-check"></i></button>

    </div>
  </section>
</template>

<style scoped>
#workout-card,
.plan-card{
 display: flex;
 flex-direction: column;
}
#workout-card{
  gap: 1.5rem;
}
.workout-btns,
.plan-card-header{
  display:flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.workout-grid-line,
.workout-grid,
.workout-grid-row{
  display: grid;
  grid-template-columns: repeat(7,minmax(0,1fr));
  gap: 1rem;
}
.workout-grid-row,.workout-grid-line{
 grid-column: span 7 /span 7 ;
}
.grid-name{ 
  grid-column: span 3 /span 3 ;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.grid-name button{
  padding: 0;
  border: none;
  box-shadow: none;
}
.grid-name button:hover{
  transform: none;
  box-shadow: none;
  color: var(--color-link);
}

.workout-grid-row .grid-name button{
  opacity: 0;
  pointer-events: none;
}
.workout-grid-row:hover .grid-name button{
  pointer-events: all;
  opacity: 1;
}
.grid-name p {
  text-transform: capitalize;
}
.grid-weights{
  grid-column: span 2 /span 2;
}
.workout-btns button{
  flex: 1;
}
.workout-btns button i{
  padding-left: 0.5 rem;
}
.excercise-description{
display: flex;
flex-direction: column;
gap: 1rem;
width: 100%;
}
.excercise-description h4{
  text-transform: capitalize;
}
.excercise-description button i{
  padding: 0.5rem;
}
</style>

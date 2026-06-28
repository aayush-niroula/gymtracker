import { defineStore } from "pinia";
import { workoutProgram, exerciseDescriptions, gymHealthFacts } from "@/utils";

type WorkoutProgramKeys = keyof typeof workoutProgram;

export const useWorkoutStore = defineStore("workout", {
  state: () => ({
    workouts: workoutProgram,
    descriptions: exerciseDescriptions as Record<string, string>,
    facts: gymHealthFacts,

    selectedWorkout: 0 as WorkoutProgramKeys,
    selectedExercise: null as string | null,
  }),

  getters: {
    currentWorkout: (state) => state.workouts[state.selectedWorkout],

    exerciseDescription: (state) => {
      if (!state.selectedExercise) return "";
      return state.descriptions[state.selectedExercise];
    },

    randomFact: (state) => {
      const index = Math.floor(Math.random() * state.facts.length);
      return state.facts[index];
    },
  },

  actions: {
    setWorkout(day: WorkoutProgramKeys) {
      this.selectedWorkout = day;
    },

    setExercise(name: string) {
      this.selectedExercise = name;
    },

    closeExercise() {
      this.selectedExercise = null;
    },
  },
});
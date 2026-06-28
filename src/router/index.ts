import {createRouter,createWebHistory} from "vue-router"
import Welcome from "@/components/pages/Welcome.vue"
import Dashboard from "@/components/pages/Dashboard.vue"
import Workout from "@/components/pages/Workout.vue"
import Rules from "@/components/Rules.vue"
import Tips from "@/components/Tips.vue"
const routes =[
  {
    path:'/',
    component:Welcome
  },
  {
    path:'/dashboard',
    component:Dashboard
  },
  {
    path:'/workout',
    component:Workout
  },
  {
    path:'/rules',
    component:Rules
  },
  {
    path:'/tips',
    component:Tips
  },
]

const router =createRouter({
    history:createWebHistory(),
    routes
})

export default router
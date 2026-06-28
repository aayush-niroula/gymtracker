<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
    <section id="welcome">
        <div class="benefits">
            <h2>Complete this program <br> if you want too...</h2>

            <div>
                <p>✅Follow a single program with proven results</p>
                <p>✅Get fit ,healthy,strong and absolutely shredded</p>
                <p>✅Learn more about gym,training,and technique</p>
            </div>

        </div>
        <div>
            <h3>The training plan</h3>
            <p>This training plan follows a structure known as the 
                <strong>Bro Split</strong>
            </p>
            <h5><i>Push &rarr; Pull &rarr; Legs &rarr; Repeat</i> </h5>
        </div>
        <div class="card challenge">
            <h3>🔥Your challenge</h3>
            <p>Complete all the workout and track your progress along the way </p>
            <p>Do you accept ?</p>
            <button @click="router.push('/dashboard')">Begin &rarr;</button>

        </div>
    </section>

</template>

<style scoped>
#welcome,.challenge,.benefits{
    display: flex;
    flex-direction: column;
}

#welcome{
    gap:1.5rem;
}
.benefits{
    gap: 0.5rem;
}
.challenge{
    gap: 0.2rem;
}
@media(min-width:640px){
    #welcome{
        gap: 2rem;
        padding:1rem 0;
    }
    .benefits{
        gap:1rem;
    }
}
</style>
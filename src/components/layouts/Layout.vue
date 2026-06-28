<script setup>
import router from '@/router';

</script>

<template>
<header>
    <h1 class="text-gradient" @click="router.push('/')">GYMTRACKER</h1>
    <nav>
        <button @click="router.push('/rules')">Rules</button>
        <button @click="router.push('/tips')">Tips</button>
    </nav>
</header>
<main>
    <slot/>
</main>
<footer>
    <small>Created By</small>
    <a href="https://github.com/aayush-niroula" target="_blank">
         <img src="https://avatars.githubusercontent.com/u/137910895?v=4" alt="profile">
         <p>Aayush <i class="fa-brands fa-github"></i> </p>

    </a>
</footer>
</template>

<style scoped>

header,footer,main{
    padding: 1rem;
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
}
header{
    display: flex;
    justify-content: space-between;
    align-items: center;
}
header h1{
    cursor: pointer;
}
nav{
    display: flex;
    gap: 0.5rem;
}
nav button{
    background: var(--background-muted);
    border: 1px solid transparent;
    border-radius: 0.25rem;
    color: inherit;
    padding: 0.4rem 0.8rem;
    cursor: pointer;
    transition: border-color 200ms;
}
nav button:hover{
    border-color: var(--color-link);
}
main{
    flex: 1;
}

footer{
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    align-items: center;
    padding: 3rem 0;
    padding-bottom: 4rem;
}
footer a{
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem;
    padding-right: 0.5rem;
    background: var(--background-muted);
    border-radius: 4rem;
    border: 1px solid transparent;
    transition-duration: 200ms;
    text-decoration: none;
}
footer a:hover{
border-color: var(--color-link);
}
footer a img{
    max-width: 30px;
    aspect-ratio: 1/1;
    border-radius: 100%;
}
</style>
<script setup lang="ts">

type PortalProps = {
  handleCloseModal: (event: PointerEvent) => void
}

const {handleCloseModal} = defineProps<PortalProps>()

function handleUnderlayClick(event: PointerEvent) {
  handleCloseModal(event)
}

function handleContentClick(event: MouseEvent) {
  event.stopPropagation()
}

</script>

<template>
  <Teleport to="#portal">
    <div class="portal-container">
      <div role="button" tabindex="0" @click="handleUnderlayClick" class="portal-underlay">
       <div @click="handleContentClick" class="portal-content">
         <slot/>
        </div>
       </div>
    </div>

  </Teleport>
</template>

<style scoped>
.portal-container{
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1001;
}
.portal-underlay{
  position: absolute;
  inset: 0;
  background: var(--background-primary);
  opacity: 0.7;
  z-index: 999;
  border: none;
  padding: none;
}

.portal-content{
  position: absolute;
  z-index: 1000;
  top: 50%;
  left: 50%;
  transform: translate(-50%,-50%);
  width: 600px;
  max-width: 90vw;
  max-height: 80vh;
  display: grid;
  place-items: center;
  background: var(--background-primary);
  border-radius: var(--border-radius-small);
  padding: 1rem;
  border: 1px solid var(--background-muted);
}
</style>
<script setup lang="ts">
const { lgAndUp } = useDisplay();
defineEmits(["open:settings"]);
</script>
<template>
  <v-btn
    data-reveal="fade-left" data-reveal-delay="60"
    id="settings-button"
    class="text-grey"
    :class="{ desktop: lgAndUp }"
    size="small"
    variant="flat"
    @click="$emit('open:settings', true)"
    icon="mdi-menu"
  />
</template>
<style scoped>
#settings-button {
  position: fixed;
  top: 15px;
  right: 15px;
  z-index: 1000 !important;
  border: 1px solid var(--v-theme-gray2);
  border-radius: 30px;
  background-color: var(--v-theme-gray3);
  /* Its own transition replaces the reveal's (an id beats it), so it carries
     the reveal's opacity and movement too. */
  transition:
    color 0.3s,
    border-color 0.3s,
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) 60ms,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 60ms;
}
#settings-button:hover {
  color: var(--v-theme-primary)!important;
  border-color: var(--v-theme-primary)!important;
}
#settings-button.desktop {
  top: 15px;
  right: 75px;
}
</style>